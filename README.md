# The Board - Campus/Community Lost & Found

A lightweight full-stack web app for reporting and reuniting lost items on a campus or in a community. Users can post Lost or Found notices, search and filter the board, view item details, and mark an item as Reunited once it has been claimed.

**Live Demo:** https://campus-lost-found-zqts.onrender.com/  
**GitHub:** https://github.com/Pradeep9-liv/campus-lost-found

---

## Why The Board?

Campus lost-and-found systems are often scattered across WhatsApp groups, physical notice boards, or security desks. These approaches make it difficult to search existing reports, identify whether an item has already been found, or know when an item has been returned.

**The Board** turns that informal process into a simple, searchable digital notice board with no login required.

---

## Features

- Post a **Lost** or **Found** notice
- Add title, category, location, date, description, optional photo, and contact information
- Browse **All / Lost / Found** notices
- Search notices using keywords
- Filter by category
- Filter by status: **Still Looking / Reunited / All**
- Open any notice to view its complete details
- Mark a notice as **Reunited** once the item is returned
- Live statistics showing:
  - Active notices
  - Reunited items
  - Total notices posted
- Responsive interface that adapts from mobile phones to desktop screens
- Keyboard-navigable cards and visible focus states
- No account or login required

---

## Tech Stack

### Backend

- Node.js
- Express.js
- CORS

### Frontend

- HTML
- CSS
- Vanilla JavaScript

No frontend framework or build tool is required.

### Storage

- JSON file storage using Node.js `fs`
- Data is stored in `lostfound.json`
- Uploaded photos are stored as base64 data inside the JSON file

The lightweight JSON storage was intentionally chosen to keep the project simple and easy to install and demonstrate without requiring a database engine or native build tools.

---

## How It Works

```text
User
  │
  ▼
Responsive Web Interface
  │
  ▼
Vanilla JavaScript
  │
  ▼
Express REST API
  │
  ▼
JSON Storage
(lostfound.json)
```
