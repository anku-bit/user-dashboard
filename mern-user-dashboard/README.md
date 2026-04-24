# 🚀 MERN User Management Dashboard

A full-stack user management app built with **MongoDB, Express, React, Node.js**.

## ✨ Features

- 📋 View all users in a paginated table (5 per page)
- 🔍 Search users by name (live + Enter key)
- 🔽 Filter by Gender (All / Male / Female)
- 🟢 Filter by Status (All / Active / InActive)
- ↕️ Sort users by name (A→Z / Z→A)
- ➕ Add new user with photo upload
- ✏️ Edit existing user details
- 🗑️ Delete user with confirmation modal
- 🔄 Toggle user status inline (click status badge)
- 📥 Export all users to CSV
- 🌑 Dark mode UI

---

## 📁 Project Structure

```
mern-user-dashboard/
├── backend/
│   ├── controllers/userController.js
│   ├── models/User.js
│   ├── routes/userRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/Navbar.js + Navbar.css
    │   ├── pages/Dashboard.js + Dashboard.css
    │   ├── pages/AddUser.js
    │   ├── pages/EditUser.js
    │   ├── pages/UserForm.css
    │   ├── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## ⚙️ Setup & Run

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally on port 27017)

### 1. Start MongoDB
```bash
mongod
```
Or use MongoDB Atlas — update `MONGO_URI` in `backend/.env`.

### 2. Backend
```bash
cd backend
npm install
npm run dev
# Server runs on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```

### 4. Open browser
Go to **http://localhost:3000** 🎉

---

## 🔌 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/users | Get all users (with filters/pagination) |
| GET | /api/users/:id | Get single user |
| POST | /api/users | Create new user (multipart/form-data) |
| PUT | /api/users/:id | Update user |
| PATCH | /api/users/:id/status | Update status only |
| DELETE | /api/users/:id | Delete user |
| GET | /api/users/export-csv | Download CSV |

### Query Params for GET /api/users
- `search` — name search
- `gender` — All / Male / Female
- `status` — All / Active / InActive
- `sort` — asc / desc
- `page` — page number (default 1)
- `limit` — items per page (default 5)

---

## 🌐 Environment Variables (backend/.env)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/userdashboard
```
