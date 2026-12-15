import fs from "node:fs";
let rows = [];
function add(kind, title, n, body = "", category = "", extra = {}) {
  rows.push({
    kind,
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    image: "/images/" + n + ".webp",
    body,
    category,
    position: rows.length,
    ...extra,
  });
}
[
  "Spaces for Expression",
  "The Art of Movement",
  "The Sound of Heritage",
  "Creative Encounters",
].forEach((t, i) => add("slides", t, [7, 50, 36, 41][i]));
add(
  "pages",
  "A Home for Art. A Space for Culture.",
  7,
  "Jagannatha Centre for Art & Culture brings artists, students and audiences together in Mysuru. At Aaroha Academy, weekly classes carry musical and dance traditions forward. On stage and in workshops, visitors can experience the arts together.",
  "The JCAC Experience",
  { slug: "about" },
);
add(
  "pages",
  "Dr. M Jagannath Shenoi",
  2,
  "“It is with immense joy and pride that I dedicate the JCAC Jagannatha Centre for Art and Culture to our Mysuru.”",
  "Managing Partner, Mangalore Ganesh Beedi Works · Chairman, Silent Shores Resorts & Spa",
  { slug: "about/founder" },
);
add(
  "pages",
  "Vision & Mission",
  45,
  "The founder envisions a closer community through the arts. The centre supports this purpose by making space for creative practice, teaching and public performances.",
  "Our vision",
  { slug: "about/vision" },
);
let vocal = "Monday & Thursday · 5–6 pm";
[
  [
    "Kathak",
    30,
    "Vid. Mysore B Nagaraj",
    8,
    "Saturday & Sunday · 6:30–8:30 am or 4–6 pm",
  ],
  [
    "Bharatanatyam",
    27,
    "Dr. Kripa Phadke",
    6,
    "Wednesday & Thursday · 3:30–4:30 pm (homemakers) or 5–6 pm",
  ],
  ["Hindustani Vocal", 29, "Vid. Nithin Rajaram Shastry", 8, vocal],
  ["Carnatic Vocal", 34, "Vid. N R Prashanth", 8, vocal],
  [
    "Sugama Sangeet",
    32,
    "Vid. Sunitha Chandrakumar",
    8,
    "Tuesday · 5:30–6:30 pm",
  ],
  ["Flute", 28, "Vid. Samrudh K S", 6, "Tuesday & Friday · 5–6 pm"],
  ["Tabla", 33, "Pt. Ramesh Dhannur", 8, vocal],
  ["Keyboard", 31, "Faculty to be confirmed", 5, "Sunday · 4–6 pm"],
].forEach(([t, n, f, a, s], i) =>
  add(
    "courses",
    t,
    n,
    f +
      "\nAge " +
      a +
      "+ · " +
      s +
      "\n₹" +
      (i === 4 ? "1,750" : "2,500") +
      " monthly, conditions apply. Contact Aaroha for availability.",
    i < 2 ? "Dance" : "Music",
  ),
);
add(
  "spaces",
  "Vedika Auditorium",
  13,
  "An indoor stage for music and theatre at the centre.",
  "Indoor stage",
);
add(
  "spaces",
  "Amphitheatre",
  19,
  "A stepped outdoor space where audiences gather around the performers.",
  "Open air",
);
add(
  "spaces",
  "Arterra Cafe",
  51,
  "A place to meet over coffee between classes and performances.",
  "Café",
);
add(
  "festivals",
  "Uttarayana",
  45,
  "23–27 January 2026 · The programme brought the community together for a drum jam.",
  "Festival archive",
);
add(
  "exhibitions",
  "Temple of Light",
  37,
  "Architectural drawings by Peter Rich, exhibited at JCAC.",
  "Exhibition archive",
);
add(
  "pages",
  "Privacy Policy",
  22,
  "Submitted details are stored in Supabase for authorised administrators to handle your request, registration or newsletter subscription. Contact the centre to request correction, deletion or withdrawal. The map on the contact page connects to Google.",
  "JCAC",
  { slug: "privacy-policy" },
);
add(
  "pages",
  "Terms & Conditions",
  21,
  "Please confirm fees and availability with JCAC. Enquiries do not reserve a place. External booking providers manage their own terms. Obtain permission before reusing photographs.",
  "JCAC",
  { slug: "terms-and-conditions" },
);
const galleryTitles = [
  "Aaroha Kathak class",
  "Ananya Prasad on rowing",
  "Arterra Cafe",
  "Ballet workshop",
  "Bharatanatyam workshop",
  "Children’s theatre workshop",
  "Uttarayana drum jam",
  "Pt. Venkatesh Kumar in concert",
  "Kala Saptami · Carnatic music",
  "Kala Saptami · Kathakali",
  "Piano jam with Frank Herrgott",
  "Pichwai painting workshop",
  "Sanjyotha School of Music",
  "Savirada Sharanavva",
  "Temple of Light · Peter Rich",
  "Vedika Auditorium",
  "METF Annual Festival",
  "Creative learning with Bram Studio",
  "Sculpture at JCAC",
  "JCAC Mysuru",
];
const photos = [
  50, 39, 51, 40, 47, 41, 45, 49, 44, 48, 35, 52, 36, 46, 37, 13, 42, 38, 22,
  21,
];
for (const i of [3, 4, 5, 11, 17])
  add(
    "workshops",
    galleryTitles[i],
    photos[i],
    "From the JCAC gallery · Past workshop. Registration closed.",
    "Workshop archive",
  );
add(
  "events",
  "Uttarayana 2026",
  45,
  "JCAC · A celebration of the arts in Mysuru.",
  "Festivals",
  {
    slug: "uttarayana",
    starts: "2026-01-23T00:00:00+05:30",
    booking: "closed",
  },
);
add(
  "events",
  "World Music Day Celebration",
  13,
  "21 June 2025 · Auditorium",
  "Music",
  {
    slug: "world-music-day",
    starts: "2025-06-21T00:00:00+05:30",
    booking: "closed",
  },
);
galleryTitles.forEach((title, i) =>
  add(
    "gallery",
    title,
    photos[i],
    "",
    [
      "Dance",
      "Theatre",
      "Architecture",
      "Workshops",
      "Dance",
      "Theatre",
      "Festivals",
      "Music",
      "Music",
      "Festivals",
      "Music",
      "Workshops",
      "Music",
      "Theatre",
      "Exhibitions",
      "Architecture",
      "Festivals",
      "Workshops",
      "Architecture",
      "Architecture",
    ][i],
  ),
);
const urls = [
  "",
  "academy",
  "academy/dance",
  "academy/music",
  "academy/faculty",
  "academy/schedule",
  "academy/fees",
  "events",
  "events/calendar",
  "events/past",
  "workshops",
  "festivals",
  "exhibitions",
  "spaces",
  "gallery",
  "visit",
  "contact",
  "volunteer",
  ...rows
    .filter((a) => a.kind !== "slides")
    .map(
      (a) =>
        (({ courses: "academy/courses/", pages: "" })[a.kind] ?? a.kind + "/") +
        a.slug,
    ),
];
fs.writeFileSync(
  "public/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map((p) => "<url><loc>https://jcacmysuru.com/" + p + "</loc></url>")
      .join("") +
    "</urlset>",
);
fs.writeFileSync("src/seed.json", JSON.stringify(rows, null, 2));
fs.writeFileSync(
  "supabase/seed.sql",
  rows
    .map(
      (r) =>
        "insert into content (" +
        Object.keys(r) +
        ") values (" +
        Object.values(r).map(
          (v) => "'" + String(v).replaceAll("'", "''") + "'",
        ) +
        ") on conflict(kind,slug) do nothing;",
    )
    .join("\n"),
);
