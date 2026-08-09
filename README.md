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

Users interact with the board through the browser. The frontend communicates with the Express API, which reads and updates the JSON-based data store.

---

## API

| Method | Route                   | Description                        |
| ------ | ----------------------- | ---------------------------------- |
| GET    | `/api/items`            | List notices with optional filters |
| GET    | `/api/items/:id`        | Get one notice                     |
| POST   | `/api/items`            | Create a Lost/Found notice         |
| PATCH  | `/api/items/:id/status` | Update notice status               |
| DELETE | `/api/items/:id`        | Delete a notice                    |
| GET    | `/api/stats`            | Get board statistics               |

### `/api/items` Filters

The endpoint supports:

```text
/api/items?type=
/api/items?category=
/api/items?status=
/api/items?q=
```

Filters can also be combined.

---

## Project Structure

```text
campus-lost-found/
│
├── server.js          # Express server and REST API
├── db.js              # JSON-file storage layer
├── seed.js            # Demo/sample data
├── package.json       # Project configuration
├── package-lock.json
├── render.yaml        # Render deployment configuration
├── Procfile           # Process configuration for compatible hosts
│
└── public/
    ├── index.html     # Main interface
    ├── styles.css     # Responsive design and styling
    └── app.js         # Frontend logic, API calls and interactions
```

---

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Pradeep9-liv/campus-lost-found.git
cd campus-lost-found
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the application

```bash
npm start
```

Open:

```text
http://localhost:3000
```

The JSON data file is created automatically when the application first writes data.

---

## Demo Data

The project includes a seed script for populating the board with realistic demo notices.

Run:

```bash
npm run seed
```

The demo dataset contains **7 Lost/Found notices** covering categories such as electronics, bags, keys, ID cards, clothing, jewelry, and personal belongings.

The seeded data gives judges and demo users an immediately populated board instead of an empty screen.

---

## Deployment

The application is deployed publicly using Render.

**Live Demo:**

https://campus-lost-found-zqts.onrender.com/

The application runs as a Node.js web service and uses the existing Express server to serve both the frontend and API.

### Render Free Tier

The application is currently hosted on Render's free tier. Free web services can sleep after a period of inactivity, so the first request after the service has been idle may take some time while the server wakes up.

For a live demonstration, opening the URL shortly before the demo ensures the service is awake.

---

## Design & Responsive UI

The interface was designed to work across different screen sizes.

On smaller screens:

- Navigation/actions stack vertically
- Notice cards become a single-column layout
- Form fields stack vertically
- Buttons expand to fit the available width
- Modal content adapts to the screen
- Images scale within their containers

The application therefore works on both **mobile devices and desktop browsers**.

---

## Design Decisions

### No Login

The project intentionally does not require user accounts. A person who finds or loses something should be able to post a notice immediately without creating an account.

A future production version could add lightweight verification such as campus email verification or OTP before allowing an item to be marked as Reunited.

### Lightweight Storage

A JSON-based storage layer keeps the project easy to run and deploy without requiring a separate database server.

For a production-scale deployment, this could be replaced with PostgreSQL or another persistent database.

---

## Future Improvements

Possible next steps include:

- Campus email or OTP verification
- User accounts and ownership
- Push/email notifications for matching notices
- Automatic matching between Lost and Found posts
- Multiple campus/community boards
- Persistent production database
- Image storage using object storage rather than base64 JSON
- Admin/moderation tools
- Report or flag functionality

---

## Hackathon Context

**The Board** was built as a hackathon project focused on solving a simple but common real-world problem: making campus and community lost-and-found systems easier to use, search, and maintain.

The goal was to keep the experience fast and frictionless while still providing enough structure to turn scattered lost-and-found reports into a searchable digital board.
