// Everything that changes from wedding to wedding lives here. Edit this file; the pages are built from it.
// Dates and times are written in the wedding's own time (Malaysia, UTC+8), whatever time zone the visitor is in.
window.CARD = {
  partnerOne: "Nur Syazwani",
  partnerTwo: "Ahmad Shamil",
  date: "2027-01-17T11:30:00",
  utcOffsetHours: 8,                    // Malaysia time, used for the countdown and the calendar file
  timeZoneId: "Asia/Kuala_Lumpur",      // the same zone by name, for the Google Calendar button

  hosts: "Yusri Bin Yunus  &  Norizan Binti Melan @ Sarif",
  partnerOneParentage: "Binti Yusri",
  partnerTwoParentage: "Bin Ahmad Shamsul",

  verse: "Dan Kami menciptakan kamu berpasang-pasangan",
  verseSource: "Surah An-Naba' [78:8]",
  prayer: "Berkatilah majlis perkahwinan mereka. Satukanlah hati kedua mempelai ini seperti mana Engkau satukan hati Adam & Hawa dan seperti Engkau satukan hati Muhammad S.A.W & Siti Khadijah. Semoga Allah S.W.T memberkati mereka serta menghimpunkan mereka kebaikan dan keberkatan didunia dan diakhirat.",

  programme: [
    { time: "11:30 AM", title: "Ketibaan Tetamu" },
    { time: "12:30 PM", title: "Ketibaan Pengantin" },
    { time: "3:30 PM", title: "Majlis Bersurai" },
  ],

  event: {
    name: "Majlis Perkahwinan",
    startsAt: "2027-01-17T11:30:00",
    endsAt: "2027-01-17T15:30:00",
    venue: "Meranti Garden",
    address: "Lot 6371 Lorong Mughni, Off, Jalan Meranti, Kampung Bukit Kapar, Selangor, 42200 Kapar, Selangor",
    mapUrl: "",                         // optional: paste a Google Maps share link to use it for the Google Maps button
  },

  // Numbers may be written the Malaysian way (019...) or in full (+6019...); the WhatsApp link needs the country code.
  countryCode: "60",
  contacts: [
    { name: "Syazwani", role: "Pengantin Perempuan", phone: "0193211425" },
    { name: "Shamil", role: "Pengantin Lelaki", phone: "0195001806" },
    { name: "Nama Kenalan 3", role: "Keluarga", phone: "" },     // empty phone = shown greyed out
  ],

  // RSVP: paste the link of your Google Form here. Empty = guests see "will be shared soon".
  rsvpFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScxuEROhmVmr0X-ruKaUBK_i5_cVpjtvtko-RHvRYJBucHYnQ/viewform",
  rsvpDeadline: "2027-01-10",
};
