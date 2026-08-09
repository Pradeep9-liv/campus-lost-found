// Seeds the board with demo data.
// Safe to run multiple times: if data already exists, it does nothing.

const db = require("./db");

const existing = db.stats();

if (existing.total > 0) {
  console.log(
    `Database already contains ${existing.total} items. Skipping seed.`,
  );
  process.exit(0);
}

const items = [
  {
    type: "lost",
    title: "Black Wildcraft Backpack",
    category: "bag",
    location: "Block C Canteen",
    event_date: "2026-08-07",
    description:
      "Navy blue laptop bag with a mountain-shaped keychain and a dented front pocket zipper. Has my chemistry notes inside.",
    contact_name: "Asha Menon",
    contact_info: "asha.menon@example.com",
  },
  {
    type: "found",
    title: "Set of keys with red tag",
    category: "keys",
    location: "Library, 2nd floor near the printers",
    event_date: "2026-08-08",
    description:
      "Three keys on a ring, one looks like a scooter key. Small red plastic tag, no name on it.",
    contact_name: "Rahul Verma",
    contact_info: "9876543210",
  },
  {
    type: "lost",
    title: "iPhone 13, blue case",
    category: "electronics",
    location: "Main Auditorium, row 12",
    event_date: "2026-08-09",
    description:
      "Left it on the seat during the morning session. Cracked screen protector, blue silicone case, lock screen has a dog wallpaper.",
    contact_name: "Priya Sharma",
    contact_info: "priya.s@example.com",
  },
  {
    type: "found",
    title: 'College ID card - name starts with "K"',
    category: "id-cards",
    location: "Bus stop outside Gate 2",
    event_date: "2026-08-08",
    description:
      "Found on the ground near the bus stop. Photo ID, third-year student, name partially readable starting with K.",
    contact_name: "Security Desk",
    contact_info: "security@example.edu / +91 90000 12345",
  },
  {
    type: "lost",
    title: "Grey hoodie with a small tear on the sleeve",
    category: "clothing",
    location: "Basketball court",
    event_date: "2026-08-06",
    description:
      "Left it on the bench after a match. Plain grey, size M, small tear near the left cuff.",
    contact_name: "Karan Patel",
    contact_info: "karan.p@example.com",
  },
  {
    type: "found",
    title: "Silver hoop earring",
    category: "jewelry",
    location: "Girls hostel common room",
    event_date: "2026-08-05",
    description:
      "Single silver hoop, found near the couch. Handed in to the hostel warden - message to arrange pickup.",
    contact_name: "Meera Iyer",
    contact_info: "meera.iyer@example.com",
  },
  {
    type: "lost",
    title: "waterbottle",
    category: "clothing",
    location: "in classroom 201 in block B",
    event_date: "2026-08-08",
    description: "steel Milton, 1L capacity",
    contact_name: "Pradeep",
    contact_info: "srsyr@exam.com",
  },
];

console.log("Seeding the board...");

const created = items.map((item) => db.insert(item));

console.log(`Created ${created.length} items.`);

// Match the existing demo data:
// #1 Black Wildcraft Backpack → resolved
// #6 Silver hoop earring → resolved
db.updateStatus(created[0].id, "resolved");
db.updateStatus(created[5].id, "resolved");

console.log("Marked demo items #1 and #6 as reunited.");

console.log("Seed complete.");
