# Submission Copy - The Board (Campus/Community Lost & Found)

## One-liner

**The Board** - a simple digital lost & found for campuses and communities. Post it, search it, claim it.

---

## Short Pitch

Campus lost-and-found systems are often scattered across WhatsApp groups, physical notice boards, and security desks, making them difficult to search and easy to forget. **The Board** turns this process into a simple, login-free digital notice board where users can report lost or found items, search and filter existing notices, and mark an item as reunited once it is returned.

---

## The Problem

Losing an item on campus is frustrating, but finding it again can be even harder.

A lost item might be mentioned in a WhatsApp group, handed to security, posted on a physical notice board, or simply left unreported. There is no single searchable place where students can check whether someone has already found their belongings.

Even when an item is eventually returned, the original post may remain visible with no indication that the problem has been solved.

The result is a fragmented process with poor discoverability and no clear closure.

---

## The Solution

**The Board** is a lightweight web-based campus and community Lost & Found system.

Anyone can quickly create a **Lost** or **Found** notice with:

- Item name
- Category
- Location
- Date
- Description
- Optional photo
- Contact information

Other users can then browse, search, and filter the board to find relevant notices.

Once an item has been returned to its owner, the notice can be marked **Reunited**, keeping the board useful and preventing resolved reports from remaining in the active list.

---

## How It Works

1. **Post** a Lost or Found notice.
2. **Search** the existing board using keywords.
3. **Filter** by Lost/Found, category, and status.
4. **Open** a notice to view complete details.
5. **Contact** the person who posted it.
6. **Mark as Reunited** once the item is successfully returned.

The entire process works without requiring users to create an account.

---

## Key Features

- Lost and Found notice creation
- Keyword search
- Lost / Found / All tabs
- Category filtering
- Status filtering
- Detailed notice view
- Optional image upload
- Contact information
- Reunited status
- Live board statistics
- Responsive mobile and desktop interface
- Keyboard-accessible interactions
- No-login experience

---

## Technology

**Backend:** Node.js + Express

**Frontend:** Vanilla HTML, CSS and JavaScript

**Storage:** Lightweight JSON-file storage

The application intentionally avoids a frontend framework and database dependency to keep the project lightweight, easy to run, and easy to demonstrate during a hackathon.

---

## Why This Approach?

The project focuses on solving the user problem rather than adding unnecessary complexity.

A student who loses an item should not have to:

- Create an account
- Learn a complicated interface
- Search through hundreds of unrelated messages
- Wait for an administrator before posting

The Board provides a direct flow:

**Post → Search → Contact → Reunite**

---

## Demo

**Live Demo:**  
https://campus-lost-found-zqts.onrender.com/

**GitHub Repository:**  
https://github.com/Pradeep9-liv/campus-lost-found

The deployed demo includes sample Lost and Found notices so that the board is populated when judges open it.

---

## Technical Highlights

- REST API built with Express
- JSON-based read/write storage
- Client-side rendering with vanilla JavaScript
- Search and multi-filter functionality
- Dynamic statistics
- Modal-based notice creation
- Optional image handling using base64 data
- Responsive CSS layout
- Seeded demo data for reliable presentation

---

## What Makes It Useful?

The value of The Board is its simplicity.

It takes a familiar physical campus notice board and adds the capabilities that a digital system can provide:

- Searchability
- Filtering
- Structured information
- Item status
- Remote access
- Mobile accessibility
- Clear closure when an item is reunited

Instead of asking:

> "Has anyone seen my lost item?"

users can search a single shared board and immediately see whether a relevant Lost or Found notice already exists.

---

## Future Scope

For a production version, the project could be extended with:

- Campus email or OTP verification
- User accounts
- Automatic Lost ↔ Found matching
- Push notifications
- Email alerts
- Persistent database storage
- Image/object storage
- Admin moderation
- Multiple campus/community boards
- Fraud and false-claim prevention

---

## Problem Statement

**Real-world problem:** Campus and community lost-and-found systems are informal, scattered, difficult to search, and provide little visibility into whether an item has actually been returned.

**Our solution:** The Board transforms that process into a structured, searchable, responsive digital notice board with a simple closed-loop workflow from reporting an item to marking it as reunited.
