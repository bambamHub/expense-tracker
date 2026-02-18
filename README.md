# 💰 Expense Tracker (MERN + Vite + Tailwind)

A full-stack Expense Tracker web application built using the MERN stack.
Users can add, view, filter, and manage expenses with a modern dashboard UI.

---

`
 Website Link -> https://expense-tracker-three-sigma-36.vercel.app/
`

## 🚀 Features

* ➕ Add expenses
* 📊 Dashboard overview
* 🔍 Filter by category
* 📅 Sort by date
* 💵 Total expense calculation
* ☁️ MongoDB Atlas database
* 🎨 Tailwind CSS modern UI
* 📱 Responsive design

---

## 🛠️ Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose

---

## 📁 Project Structure

```
expense-tracker/
│
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── api.js
│   └── .env
│
└── README.md
```

---

Demo Page -> 
<img width="1919" height="863" alt="image" src="https://github.com/user-attachments/assets/0e3de98d-308e-4fb5-a77e-eb67a82801c2" />

<img width="1916" height="866" alt="image" src="https://github.com/user-attachments/assets/8a5133f8-0d26-48e1-b12d-c7923d3d098b" />



## ⚙️ Installation

### 1️⃣ Clone Repo

```
git clone https://github.com/yourusername/expense-tracker.git
cd expense-tracker
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env`:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_url
CLIENT_URL=http://localhost:5173
```

Run server:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
```

Create `.env`:

```
VITE_API_URL=http://localhost:5000
```

Run:

```
npm run dev
```

---

## 🌐 API Endpoints

| Method | Route     | Description      |
| ------ | --------- | ---------------- |
| POST   | /expenses | Create expense   |
| GET    | /expenses | Get all expenses |

---

## 📊 Dashboard Includes

* Total expenses count
* Total spent amount
* Category count

---

## 🧪 Sample Expense JSON

```json
{
  "amount": 500,
  "category": "Food",
  "description": "Dinner",
  "date": "2026-02-19"
}
```

---

## 🚀 Deployment

* Frontend → Vercel
* Backend → Render
* Database → MongoDB Atlas

(Deployment steps below 👇)

---

## 👨‍💻 Author

**Bambam Kumar Gupta**
B.Tech — MNNIT Allahabad

---

## 📜 License

This project is for educational & submission purposes.
