# 📇 Cardfile — Contact Book

> A full-stack contact management app built with **Node.js**, **Express**, and **MongoDB** (Mongoose).  
> Create, search, edit, and delete contacts through a beautiful card-based UI — all backed by a REST API with schema-level validation.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📋 **Full CRUD** | Create, read, update, and delete contacts via REST API |
| 🔍 **Live Search** | Filter contacts by name, email, or phone in real time |
| 🔤 **A–Z Alphabet Rail** | Jump to contacts by letter — like tabs on a card catalog |
| ⭐ **Favorites** | Star contacts to pin them to the top of the list |
| ✅ **Schema Validation** | Required fields, unique email, regex patterns, and length limits enforced at the database layer |
| 🎨 **Modern UI** | Responsive card-based layout with Google Fonts (Inter, Fraunces, IBM Plex Mono) |
| 🔔 **Toast Notifications** | User-friendly success/error feedback on every action |
| 🛡️ **Error Handling** | Centralized error middleware with clear, consistent JSON responses |
| 🌱 **Seed Script** | Populate the database with 5 sample contacts in one command |

---

## 📁 Project Structure

```
contact-book/
├── server.js                  # Express app entry point
├── seed.js                    # Inserts sample contacts into the DB
├── .env.example               # Environment variable template
├── package.json
│
├── config/
│   └── db.js                  # MongoDB connection handler
│
├── models/
│   └── Contact.js             # Mongoose schema with validation rules
│
├── controllers/
│   └── contactController.js   # CRUD business logic
│
├── routes/
│   └── contactRoutes.js       # /api/contacts route definitions
│
├── middleware/
│   └── errorHandler.js        # 404 catch-all & centralized error handler
│
└── public/                    # Frontend (served as static files)
    ├── index.html
    ├── css/style.css
    └── js/app.js
```

---

## 🛠️ Prerequisites

Before you begin, make sure you have:

- **[Node.js](https://nodejs.org/)** v18 or later
- **MongoDB** — choose one:
  - 🖥️ [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on `127.0.0.1:27017`
  - ☁️ A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (no local install needed)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/contact-book.git
cd contact-book
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and set your values:

```env
# For local MongoDB (default — works out of the box):
MONGO_URI=mongodb://127.0.0.1:27017/cardfile

# For MongoDB Atlas, replace with your connection string:
# MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/cardfile

PORT=5000
```

### 4. Seed sample data *(optional)*

```bash
npm run seed
```

This inserts 5 sample contacts so the app isn't empty on first run.

### 5. Start the server

```bash
npm start
```

You'll see:

```
Server running -> http://localhost:5000
MongoDB connected -> 127.0.0.1/cardfile
```

### 6. Open in your browser

Navigate to **[http://localhost:5000](http://localhost:5000)** 🎉

> **💡 Tip:** For development with auto-restart on file changes, use:
> ```bash
> npm run dev
> ```

---

## 📖 How to Use

| Action | How |
|---|---|
| **Create** | Click **"+ New contact"** and fill in the form |
| **Search** | Type in the search bar to filter by name, email, or phone |
| **Browse** | Use the **A–Z rail** on the left to jump to a letter |
| **Edit** | Click **"Edit"** on any contact card |
| **Delete** | Click **"Delete"** on a card and confirm |
| **Favorite** | Click the **⭐ star** to pin/unpin a contact to the top |

---

## 📡 API Reference

Base URL: `http://localhost:5000/api`

All responses follow the shape: `{ success: boolean, data | message }`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/contacts` | List all contacts. Optional `?search=` query param |
| `GET` | `/api/contacts/:id` | Get a single contact by ID |
| `POST` | `/api/contacts` | Create a new contact |
| `PUT` | `/api/contacts/:id` | Update an existing contact |
| `DELETE` | `/api/contacts/:id` | Delete a contact |

### Example — Create a contact

```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ava Patel",
    "email": "ava@example.com",
    "phone": "+1 415-555-0148",
    "address": "120 Market St, San Francisco, CA",
    "notes": "Met at the dev conference",
    "favorite": true
  }'
```

### Example — Search contacts

```bash
curl "http://localhost:5000/api/contacts?search=ava"
```

---

## 🗃️ Data Model

The `Contact` schema (`models/Contact.js`) enforces validation at the database level:

| Field | Type | Rules |
|---|---|---|
| `name` | String | **Required**, 2–80 characters |
| `email` | String | **Required**, **unique**, valid email format |
| `phone` | String | **Required**, valid phone format (7–20 chars) |
| `address` | String | Optional, max 200 characters |
| `notes` | String | Optional, max 500 characters |
| `favorite` | Boolean | Defaults to `false` |
| `createdAt` | Date | Auto-generated by Mongoose |
| `updatedAt` | Date | Auto-generated by Mongoose |

---

## 🧰 Available Scripts

| Script | Command | Description |
|---|---|---|
| **Start** | `npm start` | Run the server with Node.js |
| **Dev** | `npm run dev` | Run with nodemon (auto-restart on changes) |
| **Seed** | `npm run seed` | Populate DB with 5 sample contacts |

---

## 🏗️ Built With

- **[Node.js](https://nodejs.org/)** — JavaScript runtime
- **[Express](https://expressjs.com/)** — Web framework for Node.js
- **[MongoDB](https://www.mongodb.com/)** — NoSQL document database
- **[Mongoose](https://mongoosejs.com/)** — MongoDB ODM with schema validation
- **Vanilla HTML/CSS/JS** — Lightweight frontend, no framework overhead

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/my-feature`
3. **Commit** your changes: `git commit -m "Add my feature"`
4. **Push** to the branch: `git push origin feature/my-feature`
5. **Open** a Pull Request

---

## 💡 Ideas for Extension

- 📄 Add **pagination** for large contact lists
- 🏷️ Add **tags/groups** with many-to-many relationships
- 🔐 Add **authentication** so each user sees only their own contacts
- 🩹 Switch `PUT` to `PATCH` for **partial updates**
- 📤 **Import/export** contacts as CSV or vCard
- 🌙 Add a **dark mode** toggle

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ using Node.js, Express & MongoDB
</p>
