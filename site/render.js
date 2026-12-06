// Builds the pages, the pop-ups and the countdown from config.js.
// Every text from config.js goes through esc(), so nothing typed there can break the page.
(function () {
    "use strict";
    const C = window.CARD;
    const main = document.getElementById("pages");
    const modalRoot = document.getElementById("modal-root");

    // ---- Malay names and small helpers -------------------------------------------------------------------------
    const DAYS = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
    const MONTHS = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const enc = encodeURIComponent;
    const pad = n => String(n).padStart(2, "0");

    // "2027-01-17T11:30:00" -> its clock parts. These are the wedding's own clock values: no time-zone conversion.
    const parse = s => { const [y, mo, d, h = 0, mi = 0] = String(s).match(/\d+/g).map(Number); return { y, mo, d, h, mi }; };
    const addHours = (p, n) => { const t = new Date(Date.UTC(p.y, p.mo - 1, p.d, p.h + n, p.mi)); return { y: t.getUTCFullYear(), mo: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes() }; };
    const dayName = p => DAYS[new Date(Date.UTC(p.y, p.mo - 1, p.d)).getUTCDay()];
    const longDate = p => `${p.d} ${MONTHS[p.mo - 1]} ${p.y}`;
    const dotDate = p => `${pad(p.d)}.${pad(p.mo)}.${p.y}`;
    const time12 = p => `${p.h % 12 || 12}:${pad(p.mi)} ${p.h < 12 ? "AM" : "PM"}`;
    const instant = p => Date.UTC(p.y, p.mo - 1, p.d, p.h - C.utcOffsetHours, p.mi);   // the real moment, for the countdown and .ics

    const ev = C.event;
    const wedding = parse(C.date);
    const start = parse(ev.startsAt || C.date);
    const end = ev.endsAt ? parse(ev.endsAt) : addHours(start, 3);
    const title = `${C.partnerOne} & ${C.partnerTwo}`;
    const place = `${ev.venue}, ${ev.address}`;

    // WhatsApp wants the number with the country code and no 0, + or spaces: 019... becomes 6019...
    const waNumber = phone => {
        const digits = String(phone || "").replace(/\D/g, "");
        if (!digits) return "";
        return digits.startsWith("0") ? C.countryCode + digits.slice(1) : digits;
    };

    const divider = '<div class="divider" aria-hidden="true"><span>◆</span></div>';

    // ---- Pages -------------------------------------------------------------------------------------------------
    function hostsHtml() {
        const text = (C.hosts || "").trim();
        if (!text) return "";
        const i = text.indexOf("&");
        // "Father & Mother" is shown on three centred lines: father, "&", mother.
        const inner = i < 0 ? esc(text) : `${esc(text.slice(0, i).trim())}<br><span class="host-amp">&amp;</span><br>${esc(text.slice(i + 1).trim())}`;
        return `<p class="names small">${inner}</p>`;
    }

    function pages() {
        const cover = `
<section class="page cover">
    <p class="walimah">Walimatulurus</p>
    <div class="logo">
        <img src="cover.png" alt="${esc(`Wedding invitation of ${title}, ${dotDate(wedding)}`)}">
        <img class="logo-names" src="cover-names.png" alt="Shamil &amp; Syazwani">
    </div>
    ${C.hijriDate ? `<p class="cover-hijri">${esc(C.hijriDate)}</p>` : ""}
    <p class="cover-date">${dotDate(wedding)}</p>
</section>`;

        const greeting = `
<section class="page" id="p2">
    ${C.verse ? `<p class="verse">“${esc(C.verse)}”<br><small>${esc(C.verseSource)}</small></p>${divider}` : ""}
    <p class="lead">Assalamualaikum dan Selamat Sejahtera</p>
    <p class="muted">Dengan nama Allah yang Maha Pengasih<br>lagi Maha Penyayang</p>
    ${hostsHtml()}
    <p class="muted">Dengan penuh rasa kesyukuran,<br>kami ingin menjemput<br>Dato | Datin | Tuan | Puan | Encik | Cik<br>ke majlis perkahwinan anakanda kami</p>
    <p class="names">${esc(C.partnerOne)}</p>
    <p class="parentage">${esc(C.partnerOneParentage)}</p>
    <p class="amp">&amp;</p>
    <p class="names">${esc(C.partnerTwo)}</p>
    <p class="parentage">${esc(C.partnerTwoParentage)}</p>
</section>`;

        // A vertical line runs from one item to the next to show the order of the day.
        const programme = (C.programme || []).map((p, i) =>
            `${i ? '<span class="tl-line" aria-hidden="true"></span>' : ""}<p class="item"><strong>${esc(p.time)}</strong><br>${esc(p.title)}</p>`).join("");

        const details = `
<section class="page" id="p3">
    <p class="label">Tarikh</p>
    <p class="big">${dayName(wedding)}</p>
    ${C.hijriLong ? `<p class="lead">${esc(C.hijriLong)}</p>` : ""}
    <p class="lead">${longDate(wedding)}</p>
    ${divider}
    <p class="label">Masa</p>
    <p class="lead">${time12(start)} - ${time12(end)}</p>
    ${divider}
    <p class="label">Lokasi Majlis</p>
    <p class="lead">${esc(ev.venue)}</p>
    <p class="muted">${esc(ev.address)}</p>
    ${programme ? `${divider}<p class="label">Atur Cara Majlis</p><div class="timeline">${programme}</div>` : ""}
</section>`;

        const prayer = `
<section class="page" id="p4">
    ${C.prayer ? `<p class="prayer-title">Ya Allah</p><p class="prayer">${esc(C.prayer)}</p>${divider}` : ""}
    <p class="label">Majlis akan bermula</p>
    <div class="countdown" id="countdown"></div>
</section>`;

        main.innerHTML = cover + greeting + details + prayer;
    }

    // ---- Countdown ---------------------------------------------------------------------------------------------
    function countdown() {
        const box = document.getElementById("countdown");
        const target = instant(start);
        const tick = () => {
            const left = Math.max(0, target - Date.now());
            if (left === 0) { box.innerHTML = '<p class="today">Hari ini hari bahagia!</p>'; return false; }
            const s = Math.floor(left / 1000);
            box.innerHTML = [[Math.floor(s / 86400), "hari"], [Math.floor(s % 86400 / 3600), "jam"], [Math.floor(s % 3600 / 60), "minit"], [s % 60, "saat"]]
                .map(([n, label]) => `<div><strong>${n}</strong><span>${label}</span></div>`).join("");
            return true;
        };
        if (tick()) setInterval(tick, 1000);
    }

    // ---- Pop-ups -----------------------------------------------------------------------------------------------
    const closeBtn = '<button type="button" class="btn outline" data-action="close">Tutup</button>';

    function googleCalendarUrl() {
        const f = p => `${p.y}${pad(p.mo)}${pad(p.d)}T${pad(p.h)}${pad(p.mi)}00`;
        return "https://calendar.google.com/calendar/render?action=TEMPLATE"
            + `&text=${enc(`${title} - ${ev.name}`)}&dates=${f(start)}/${f(end)}`
            + `&ctz=${enc(C.timeZoneId || "Asia/Kuala_Lumpur")}&location=${enc(place)}`;
    }

    // One .ics file, built in the browser. Times are written in UTC so every calendar app shows the right local time.
    function icsText() {
        const z = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
        const esc2 = t => String(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
        return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//WeddingCard//EN", "BEGIN:VEVENT",
            `UID:${Date.now()}@weddingcard`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(instant(start))}`, `DTEND:${z(instant(end))}`,
            `SUMMARY:${esc2(`${title} - ${ev.name}`)}`, `LOCATION:${esc2(place)}`, "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
    }

    function downloadIcs() {
        const url = URL.createObjectURL(new Blob([icsText()], { type: "text/calendar;charset=utf-8" }));
        const a = Object.assign(document.createElement("a"), { href: url, download: "majlis.ics" });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
    }

    function calendarCells() {
        const lead = new Date(Date.UTC(wedding.y, wedding.mo - 1, 1)).getUTCDay();
        const days = new Date(Date.UTC(wedding.y, wedding.mo, 0)).getUTCDate();
        const weeks = Math.ceil((lead + days) / 7);
        return Array.from({ length: weeks * 7 }, (_, i) => {
            const t = new Date(Date.UTC(wedding.y, wedding.mo - 1, 1 + i - lead));
            const inMonth = t.getUTCMonth() === wedding.mo - 1;
            const cls = inMonth ? (t.getUTCDate() === wedding.d ? "day wedding" : "day") : "day other";
            return `<span class="${cls}">${t.getUTCDate()}</span>`;
        }).join("");
    }

    const PANELS = {
        contact() {
            const rows = (C.contacts || []).map(c => {
                const who = `<span class="who"><strong>${esc(c.name)}</strong>${c.role ? `<small>${esc(c.role)}</small>` : ""}</span>`;
                const wa = waNumber(c.phone);
                return wa
                    ? `<a class="row" href="https://wa.me/${wa}" target="_blank" rel="noopener">${who}<span>WhatsApp ›</span></a>`
                    : `<div class="row off">${who}<span>Tidak tersedia</span></div>`;
            }).join("");
            return `<h2>Hubungi</h2>${rows || '<p class="muted center">Maklumat perhubungan akan dikemas kini tidak lama lagi.</p>'}${closeBtn}`;
        },
        calendar() {
            return `<h2>Kalendar</h2>
<div class="cal">
    <div class="cal-head"><strong>${MONTHS[wedding.mo - 1]} ${wedding.y}</strong><span class="pill">${dayName(wedding)}</span></div>
    <div class="cal-grid">${DAYS.map(d => `<span class="dow">${d[0]}</span>`).join("")}${calendarCells()}</div>
</div>
<p class="when-date">${pad(wedding.d)}/${pad(wedding.mo)}/${wedding.y}</p>
<p class="muted center">${time12(start)} - ${time12(end)}</p>
<a class="row" href="${esc(googleCalendarUrl())}" target="_blank" rel="noopener">Simpan ke Google Calendar <span>›</span></a>
<a class="row" href="#" data-action="ics">Simpan ke Apple Calendar <span>›</span></a>
${closeBtn}`;
        },
        location() {
            const maps = ev.mapUrl || `https://www.google.com/maps/search/?api=1&query=${enc(place)}`;
            return `<h2>Lokasi</h2>
<div class="place">
    <strong>${esc(ev.venue)}</strong>
    <p class="muted">${esc(ev.address)}</p>
    <a class="row" href="${esc(maps)}" target="_blank" rel="noopener">Google Maps <span>›</span></a>
    <a class="row" href="${esc(`https://waze.com/ul?q=${enc(place)}&navigate=yes`)}" target="_blank" rel="noopener">Waze <span>›</span></a>
</div>${closeBtn}`;
        },
        rsvp() {
            const deadline = C.rsvpDeadline ? `<p class="muted center">Sila sahkan kehadiran sebelum ${longDate(parse(C.rsvpDeadline))}</p>` : "";
            const body = C.rsvpFormUrl
                ? `<p class="center">Sila isi borang kehadiran dan tinggalkan ucapan anda.</p>${deadline}
<a class="btn center-btn" href="${esc(C.rsvpFormUrl)}" target="_blank" rel="noopener">Buka Borang RSVP</a>`
                : '<p class="muted center">Borang RSVP akan dikongsi tidak lama lagi.</p>';
            return `<h2>Kehadiran / RSVP</h2>${body}${closeBtn}`;
        },
    };

    let opener = null;
    function openPanel(name) {
        opener = document.activeElement;
        modalRoot.innerHTML = `<div class="backdrop"><div class="modal" role="dialog" aria-modal="true" tabindex="-1">${PANELS[name]()}</div></div>`;
        modalRoot.querySelector(".modal")?.focus({ preventScroll: true });
    }
    function closePanel() {
        modalRoot.innerHTML = "";
        opener?.focus?.({ preventScroll: true });
    }

    document.addEventListener("click", e => {
        const panel = e.target.closest("[data-panel]");
        if (panel) { openPanel(panel.dataset.panel); return; }
        const action = e.target.closest("[data-action]")?.dataset.action;
        if (action === "close") closePanel();
        else if (action === "ics") { e.preventDefault(); downloadIcs(); }
        else if (e.target.classList.contains("backdrop")) closePanel();      // a click on the dimmed area, not on the card
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && modalRoot.firstChild) closePanel(); });

    pages();
    countdown();
})();
