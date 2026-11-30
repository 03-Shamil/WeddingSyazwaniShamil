// Opening curtains, page reveal on scroll, gold corners, slow scrolling, and the song.
// Runs after render.js has built the pages.
(function () {
    "use strict";
    const main = document.getElementById("pages");
    const gate = document.getElementById("gate");
    const audio = document.getElementById("song");
    const btn = document.getElementById("music");
    const root = document.documentElement;

    // A page gets .visible while it is on screen and loses it when scrolled away, so its content fades in and out.
    const io = new IntersectionObserver(entries => {
        for (const e of entries) e.target.classList.toggle("visible", e.isIntersecting);
    }, { root: main, threshold: 0.25 });
    main.querySelectorAll(".page").forEach(p => io.observe(p));

    // The gold corners appear once the cover is mostly scrolled away, and stay (see .corners in app.css).
    const updateCorners = () => {
        const cover = main.querySelector(".cover");
        root.classList.toggle("past-cover", !!cover && main.scrollTop > cover.offsetHeight * 0.5);
    };
    main.addEventListener("scroll", updateCorners, { passive: true });
    updateCorners();

    // ---- Song: the round button (pause / play) is always there, unless the song file cannot be loaded -----------------
    if (audio && btn) {
        audio.addEventListener("error", () => { btn.hidden = true; });
        audio.volume = 0.5;             // half volume (0 to 1). iPhones ignore this and always use the phone's own volume.
        const sync = () => { btn.classList.toggle("on", !audio.paused); btn.setAttribute("aria-pressed", String(!audio.paused)); };
        audio.addEventListener("play", sync);
        audio.addEventListener("pause", sync);
        btn.addEventListener("click", () => { if (audio.paused) audio.play().catch(() => { }); else audio.pause(); });
    }

    // ---- Slower, eased manual scrolling with a mouse wheel / trackpad ---------------------------------------------
    // Each wheel step moves the page by this share of its normal distance, and the page glides towards the target a little
    // each frame instead of jumping. (Touch scrolling on a phone is handled by the browser and cannot be slowed this way.)
    const WHEEL_SPEED = 0.5;
    const WHEEL_EASE = 0.14;        // share of the remaining distance covered per frame: lower = longer glide
    let wheelTarget = 0, wheelRaf = 0;
    const wheelFrame = () => {
        const diff = wheelTarget - main.scrollTop;
        if (Math.abs(diff) < 0.75) { main.scrollTo({ top: wheelTarget, behavior: "instant" }); wheelRaf = 0; return; }
        const move = Math.sign(diff) * Math.min(Math.abs(diff), Math.max(1, Math.abs(diff) * WHEEL_EASE));  // at least 1px, so it never stalls
        main.scrollTo({ top: main.scrollTop + move, behavior: "instant" });
        wheelRaf = requestAnimationFrame(wheelFrame);
    };
    main.addEventListener("wheel", e => {
        if (e.ctrlKey) return;                                    // pinch-zoom keeps its normal behaviour
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? main.clientHeight : 1;
        const max = main.scrollHeight - main.clientHeight;
        const from = wheelRaf ? wheelTarget : main.scrollTop;     // keep adding to a glide that is still running
        wheelTarget = Math.min(max, Math.max(0, from + e.deltaY * unit * WHEEL_SPEED));
        if (!wheelRaf) wheelRaf = requestAnimationFrame(wheelFrame);
    }, { passive: false });

    // ---- Slow auto-scroll ------------------------------------------------------------------------------------------
    // Starts a few seconds after the invitation is opened. A touch, wheel, key or click of the visitor pauses it, and it picks
    // up again once the visitor has been still for AUTO_IDLE (scrolling by hand keeps it paused). It also waits while a
    // pop-up is open, and stops at the end of the card; scrolling back up from the end starts it again.
    const AUTO_SPEED = 42;          // pixels per second
    const AUTO_DELAY = 3500;        // ms after the tap on "Buka Jemputan": curtains (about 2s) plus a moment on the cover
    const AUTO_IDLE = 3000;         // ms of stillness before it carries on
    let autoReady = false, autoOn = false, autoLast = 0, autoFrac = 0, autoTimer = 0;
    const atBottom = () => main.scrollTop + main.clientHeight >= main.scrollHeight - 1;
    const autoTick = t => {
        if (!autoOn) return;
        if (document.querySelector(".backdrop")) { autoOn = false; scheduleResume(); return; }
        autoFrac += AUTO_SPEED * (autoLast ? (t - autoLast) / 1000 : 0);
        autoLast = t;
        const step = Math.floor(autoFrac);
        if (step > 0) {
            autoFrac -= step;
            main.scrollBy({ top: step, behavior: "instant" });
            if (atBottom()) { autoOn = false; return; }           // reached the end: wait for the visitor to scroll up
        }
        requestAnimationFrame(autoTick);
    };
    const autoResume = () => {
        if (!autoReady || autoOn) return;
        if (document.querySelector(".backdrop")) return scheduleResume();   // a pop-up is open: look again later
        if (atBottom()) return;
        autoOn = true; autoLast = 0; autoFrac = 0;
        requestAnimationFrame(autoTick);
    };
    const scheduleResume = () => { clearTimeout(autoTimer); autoTimer = setTimeout(autoResume, AUTO_IDLE); };
    const autoPause = () => { autoOn = false; if (autoReady) scheduleResume(); };
    for (const ev of ["wheel", "touchstart", "pointerdown", "keydown"]) document.addEventListener(ev, autoPause, { capture: true, passive: true });
    // Scrolls that are not ours (a finger still gliding, a wheel, the scrollbar) keep it paused until they stop.
    main.addEventListener("scroll", () => { if (autoReady && !autoOn) scheduleResume(); }, { passive: true });
    const autoStart = () => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        autoReady = true;
        autoResume();
    };

    // ---- Opening curtains ------------------------------------------------------------------------------------------
    const open = document.getElementById("open");
    if (gate && open) {
        open.addEventListener("click", () => {
            gate.classList.add("opening");             // the curtains draw back (app.css)
            if (audio) audio.play().catch(() => { });  // allowed: this is a tap
            setTimeout(() => gate.remove(), 2200);     // after the 1.8s slide that starts .25s in
            setTimeout(autoStart, AUTO_DELAY);
        });
    } else if (audio) {
        // No opening screen: start the song on the first tap instead.
        const first = () => { document.removeEventListener("pointerdown", first, true); audio.play().catch(() => { }); };
        document.addEventListener("pointerdown", first, true);
    }
})();
