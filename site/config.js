// Everything that changes from wedding to wedding lives here. Edit this file; the pages are built from it.
// Dates and times are written in the wedding's own time (Malaysia, UTC+8), whatever time zone the visitor is in.
window.CARD = {
  partnerOne: "Nur Syazwani",
  partnerTwo: "Ahmad Shamil",
  date: "2027-01-17T11:00:00",
  hijriDate: "09.08.1448H",        // shown above the date on the cover
  hijriLong: "9 Syaaban 1448H",    // shown above the date on the details page
  utcOffsetHours: 8,                    // Malaysia time, used for the countdown and the calendar file
  timeZoneId: "Asia/Kuala_Lumpur",      // the same zone by name, for the Google Calendar button

  hosts: "Yusri Bin Yunus  &  Norizan Binti Melan @ Sarif",
  partnerOneParentage: "Binti Yusri",
  partnerTwoParentage: "Bin Ahmad Shamsul",

  verse: "...dan dijadikanNya di antara kamu (suami isteri) perasaan kasih sayang dan belas kasihan.",
  verseSource: "Surah Ar-Ruum (30:21)",
  prayer: "Berkatilah majlis perkahwinan mereka. Satukanlah hati kedua mempelai ini seperti mana Engkau satukan hati Adam & Hawa dan seperti Engkau satukan hati Muhammad S.A.W & Siti Khadijah. Semoga Allah S.W.T memberkati mereka serta menghimpunkan mereka kebaikan dan keberkatan didunia dan diakhirat.",

  programme: [
    { time: "11:00 AM", title: "Ketibaan Tetamu" },
    { time: "12:00 PM", title: "Ketibaan Pengantin" },
    { time: "4:00 PM", title: "Majlis Bersurai" },
  ],

  event: {
    name: "Majlis Perkahwinan",
    startsAt: "2027-01-17T11:00:00",
    endsAt: "2027-01-17T16:00:00",
    venue: "Meranti Garden",
    address: "Lot 6371 Lorong Mughni, Off, Jalan Meranti, Kampung Bukit Kapar, Selangor, 42200 Kapar, Selangor",
    mapUrl: "",                         // optional: paste a Google Maps share link to use it for the Google Maps button
  },

  // Numbers may be written the Malaysian way (019...) or in full (+6019...); the WhatsApp link needs the country code.
  countryCode: "60",
  contacts: [
    { name: "Yusri", role: "Bapa Pengantin", phone: "0133421234" },    // empty phone = shown greyed out
    { name: "Norizan", role: "Ibu Pengantin", phone: "0133427150" },
    { name: "Syazwani", role: "Pengantin Perempuan", phone: "0193211425" },
  ],

  // RSVP: paste the link of your Google Form here. Empty = guests see "will be shared soon".
  rsvpFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScxuEROhmVmr0X-ruKaUBK_i5_cVpjtvtko-RHvRYJBucHYnQ/viewform",
  rsvpDeadline: "2027-01-10",
};
