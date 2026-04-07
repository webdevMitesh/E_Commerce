# 🛒 MERN E-Commerce Application

A full-stack E-Commerce web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). This project includes user authentication, product management, shopping cart functionality, and an admin dashboard.

---

## 🚀 Features

### 👤 User Features
- User Registration & Login (JWT Authentication)
- Browse Products
- Add to Cart
- Remove from Cart
- Responsive UI

### 🛠️ Admin Features
- Admin Dashboard
- Add / Edit / Delete Products
- Manage Users
- Manage Orders

---

## 🧰 Tech Stack

### Frontend:
- React.js
- Redux Toolkit
- CSS / Bootstrap

### Backend:
- Node.js
- Express.js

### Database:
- MongoDB

### Other Tools:
- JWT Authentication
- REST API
- Axios

---

## 📁 Project Structure
E_Commerce/
│
├── client/ # React Frontend
├── server/ # Node.js Backend
├── .gitignore
└── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/webdevMitesh/E_Commerce.git
cd E_Commerce

backkend
cd server
npm install
npm start

frontend
cd client
npm install
npm start

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key