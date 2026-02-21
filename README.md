# Client Lead Management System

A Full-Stack MVP Client Relationship Management (CRM) application built with React, Tailwind CSS, Node.js, and Express.

This system provides a clean, modern interface for capturing client leads from a public-facing contact form, and an Admin Dashboard for managing, filtering, and adding notes to those leads.

## 🚀 Features

- **Public Contact Form**: A styled, responsive form for lead capture (Name, Email, Phone, Source).
- **Admin Dashboard**: A CRM table view that lists all leads, sorted by newest first.
- **Status Management**: Leads can be moved through statuses: `New`, `Contacted`, `Converted`, `Lost`.
- **Notes System**: Admins can append timestamped notes to individual leads to track communication history.
- **Filtering**: Easily filter the dashboard by lead status.
- **In-Memory Database Ready**: The backend is currently configured to use an in-memory array for instant, zero-configuration local testing (bypassing MongoDB).

## 🛠️ Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database (Optional/Future):** MongoDB / Mongoose (Schema is included but currently commented out in favor of in-memory testing arrays).

## 📂 Folder Structure

This repository is set up as a monorepo.

```text
client-lead-management/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContactForm.jsx # Public lead capture form
│   │   │   └── LeadTable.jsx   # Admin CRM Dashboard
│   │   ├── App.jsx             # React Router setup
│   │   └── main.jsx
│   └── tailwind.config.js
├── server/                 # Node.js + Express backend
│   ├── config/
│   │   └── db.js           # MongoDB connection file
│   ├── models/
│   │   └── Lead.js         # Mongoose Lead Schema
│   ├── routes/
│   │   └── leads.js        # API endpoints (Currently using In-Memory Array)
│   └── index.js            # Server entry point
└── package.json            # Monorepo root scripts
```

## 💻 Running the Application

### Prerequisites
- Node.js (v16+ recommended)
- npm

### 1. Install Dependencies
Navigate to the root directory and run the custom install script which install packages for the root, client, and server simultaneously.

```bash
npm run install-all
```

### 2. Start the Development Servers
From the root directory, run:

```bash
npm run dev
```

This uses `concurrently` to start both the frontend and backend simultaneously.
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

### 3. Usage
- **Public Form:** Navigate to `http://localhost:5173/` to submit a test lead.
- **Admin Dashboard:** Navigate to `http://localhost:5173/admin` to view the table, update the status, and add notes to your leads.

---

## 🔧 Switching back to MongoDB

The backend is currently using a temporary array memory store for easy testing to avoid connection errors if MongoDB isn't running. If you'd like to use a persistent MongoDB database:

1. Create a `.env` file in the `server` directory and add: `MONGO_URI=your_mongodb_connection_string`.
2. In `server/index.js`, uncomment `connectDB();`.
3. In `server/routes/leads.js`, replace the `mockLeads` array logic with the Mongoose `Lead` model logic (which was included in the previous versions of the file).
