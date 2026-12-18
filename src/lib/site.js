export const STUDIO = {
  wordmark: "Atelier",
  lockup: "Sculpt + Skin",
  street: "536 Ramona St.",
  city: "Palo Alto",
  state: "CA",
  zip: "94301",
  phoneDisplay: "650-445-0881",
  phoneHref: "tel:+16504450881",
  smsHref: "sms:+16504450881",
  email: "info@ateliersculpt.com",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=536+Ramona+St+Palo+Alto+CA+94301",
  instagram: "https://www.instagram.com/ateliersculpt_",
  tiktok: "https://www.tiktok.com/@ateliersculpt",
  sarahInstagram: "https://www.instagram.com/thesarahwolff",
  hours: [
    { label: "Facial bar", value: "Tue–Sat, 10am–7pm" },
    { label: "Pilates studio", value: "Mon–Fri, 6am–8pm · Sat–Sun, 8am–4pm" },
  ],
};

export const HOUSE = {
  skin: {
    key: "skin",
    label: "Atelier Skin",
    descriptor: "facial bar",
    accent: "rose",
    disclaimer: "",
  },
  sculpt: {
    key: "sculpt",
    label: "Atelier Sculpt",
    descriptor: "Pilates studio",
    accent: "gold",
    disclaimer: "",
  },
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Reservation", to: "/pricing" },
  { label: "Schedule", to: "/schedule" },
  { label: "Careers", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const BOOK_PATHS = [
  {
    to: "/book/facial",
    house: "Atelier Skin",
    label: "A facial",
    note: "HydraFacial or custom facial. No membership needed.",
  },
  {
    to: "/book/private",
    house: "Atelier Sculpt",
    label: "A private session",
    note: "One-on-one or duet reformer with a professional instructor.",
  },
  {
    to: "/book/mat",
    house: "Atelier Sculpt",
    label: "A mat class",
    note: "Heated group classes on the weekly schedule.",
  },
];

export const HOURS_NOTE = "Facials and classes run on separate schedules.";