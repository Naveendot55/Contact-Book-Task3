# 📇 Contact Book — Task 3 (Database Integration)

A full-stack contact book built with **Node.js, Express, and MongoDB (Mongoose)**. It covers schema design, full CRUD (Create, Read, Update, Delete) over a REST API, and a real frontend to use it — not just bare endpoints.

## 🔗 Live Demo

| Link | What it is |
|---|---|
| **https://contact-book-task3.onrender.com** | **Full app** — frontend + backend API + database, all working together |
| https://naveendot55.github.io/Contact-Book-Task3/ | Static frontend only (UI preview) |

> **Heads up:** GitHub Pages only serves static files — it can't run the Express server or talk to MongoDB. The Pages link is fine for a quick look at the UI, but Create/Update/Delete actions won't work there unless the frontend is pointed at the Render API. **For a fully working demo, use the Render link.**

## ✨ Features

- Add, view, search, edit, and delete contacts
- Mark contacts as favorites
- Jump to a contact by first letter with the A–Z rail
- Server-side validation (required fields, unique email, phone format) enforced at the schema level
- Clean REST API that maps directly to standard HTTP verbs

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Frontend | HTML, CSS, vanilla JavaScript |
| Deployment | Render (app) |

## 📁 Project structure

```
contact-book/
├── server.js                  # Express app entry point
├── seed.js                    # Optional: inserts sample contacts
├── config/
│   └── db.js                  # MongoDB connection
├── models/
│   └── Contact.js             # Mongoose schema
├── controllers/
│   └── contactController.js   # CRUD logic
├── routes/
│   └── contactRoutes.js       # /api/contacts routes
├── middleware/
│   └── errorHandler.js        # 404 + centralized error handling
└── public/                    # Frontend (served statically by Express)
    ├── index.html
    ├── css/style.css
    └── js/app.js
```

## 🚀 Getting started locally

### Prerequisites
- [Node.js](https://nodejs.org) v18+
- A MongoDB database — [local install](https://www.mongodb.com/try/download/community) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### Setup

```bash
git clone https://github.com/naveendot55/Contact-Book-Task3.git
cd Contact-Book-Task3
npm install
cp .env.example .env   # then fill in your MONGO_URI
npm run seed            # optional: adds sample contacts
npm start
```

Open **http://localhost:5000** in your browser.

## 📡 API reference

| Method | Route | Description |
|---|---|---|
| GET | `/api/contacts` | List contacts (`?search=` optional) |
| GET | `/api/contacts/:id` | Get one contact |
| POST | `/api/contacts` | Create a contact |
| PUT | `/api/contacts/:id` | Update a contact |
| DELETE | `/api/contacts/:id` | Delete a contact |

All responses are JSON in the shape `{ success, data | message }`.

## 🗺️ Roadmap / ideas

- [ ] Pagination for large contact lists
- [ ] Tags/groups (many-to-many relationship)
- [ ] User authentication so each user has their own contact list
- [ ] Switch `PUT` to `PATCH` for partial updates

## 📄 License

MIT

---

Built as part of the DecodeLabs Industrial Training Kit — Project 3: Database Integration.
