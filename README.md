# 🚀 API Assessment - User Management System

## 📌 Overview

This project is a **Node.js + Express API** with authentication and user management features.
It includes **JWT authentication, role-based access control, file upload, and MongoDB integration**.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (Authentication)
* Bcrypt (Password Hashing)
* Multer + Cloudinary (File Upload)
* Nodemailer (Email support - optional)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd <project-folder>
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the server

```bash
nodemon Assessment.js
```

👉 Server will run on:

```
http://localhost:5000
```

---

## 🔐 Authentication APIs

### 🟢 Signup

**POST** `/signup`

```json
{
  "name": "Sneha",
  "email": "sneha@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

---

### 🔵 Login

**POST** `/login`

```json
{
  "email": "sneha@gmail.com",
  "password": "123456"
}
```

👉 Returns JWT token

---

### 🟡 Get Profile (Protected)

**GET** `/user_profile`

👉 Requires token in header:

```
Authorization: Bearer <token>
```

---

## 👥 User Management APIs

### 📋 Get All Users (Admin only)

**GET** `/users`

---

### 📊 Dashboard (Admin only)

**GET** `/dashboard`

---

### ✏️ Update Profile

**PATCH** `/update_profile`

---

### ❌ Delete Account

**DELETE** `/me`

---

## 🖼️ File Upload API

### Upload Profile Image

**POST** `/upload_profile`

👉 Form-data:

```
image: file
```

---

## 🔑 Middleware

### ✅ Auth Middleware

* Verifies JWT token
* Adds user data to `req.user`

### 🔒 Role Middleware

* Restricts access based on roles (`admin`, etc.)

---

## 📁 Project Structure

```
├── Models/
│   └── user.js
├── multerconfig.js
├── Assessment.js
├── package.json
```

---

## ⚠️ Important Notes

* Passwords are securely hashed using bcrypt
* JWT expires in **1 hour**
* Role-based access implemented (`admin`, `user`, etc.)
* Protected routes require valid token

---

## 💡 Future Improvements

* Email verification
* Password reset
* Better error handling
* Logging system

---

## 👩‍💻 Author

**Sneha**

---

## ⭐ If you like this project

Give it a star ⭐ on GitHub
