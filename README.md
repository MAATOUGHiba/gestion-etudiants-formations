# Student & Training Management System

### Full-stack web application for managing students and training programs using Angular, Node.js, Express, and MongoDB

---

## 🚀 Project Summary

This is a full-stack CRUD web application designed for managing students and training programs in an academic environment.

It includes a secure admin dashboard, REST API backend, and MongoDB database, following a clean client-server architecture.

The system supports authentication, data management, image uploads, and validation.

---

## 🛠 Tech Stack

### Frontend
- Angular
- TypeScript
- HTML / CSS
- SweetAlert2

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs
- multer
- cors
- dotenv

---

## ✨ Key Features

### 🔐 Authentication
- Secure admin login
- JWT-based authentication
- Protected routes

### 🎓 Student Management
- Create / update / delete students
- View student details
- Search & filter students
- Upload profile images

### 📚 Training Management
- Create / update / delete training programs
- View training details

### 🧠 System Features
- Full CRUD operations
- Backend validation (email, ObjectId, required fields)
- Error handling system
- Secure password hashing
- Image upload system

---

## 🏗 Architecture

```txt
Angular Frontend
      ↓ HTTP Requests
Express API
      ↓
Controllers
      ↓
Mongoose Models
      ↓
MongoDB
```

---

## 📁 Project Structure

### Backend
```txt
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── uploads/
├── scripts/
├── app.js
└── package.json
```

### Frontend
```txt
frontend/
├── components/
├── services/
├── guards/
├── interceptors/
├── models/
├── pages/
└── environments/
```

---

## 🔌 API Overview

### Authentication
- `POST /api/auth/login`

### Students
- `GET /api/etudiants`
- `GET /api/etudiants/:id`
- `POST /api/etudiants`
- `PUT /api/etudiants/:id`
- `DELETE /api/etudiants/:id`

### Trainings
- `GET /api/formations`
- `GET /api/formations/:id`
- `POST /api/formations`
- `PUT /api/formations/:id`
- `DELETE /api/formations/:id`

---

## 🔐 Security Features

- JWT authentication
- Password hashing (bcrypt)
- Input validation
- MongoDB ObjectId verification
- Protected routes middleware

---

## 📂 File Upload System

- Student image upload with Multer
- File type validation (JPG, PNG, JPEG)
- File size limit
- Stored in `/uploads`

---

## ⚡ Highlights

- Full-stack CRUD application
- Secure authentication system
- RESTful API design
- Clean MVC architecture
- Angular reactive forms
- Middleware-based backend structure

---

## 🚀 Setup

### Backend
```bash
npm install
npm start
```

### Frontend
```bash
npm install
ng serve
```

---

## 📌 Default Admin

```txt
Email: admin@gmail.com
Password: admin123
```

---

## 👤 Author

**Hiba Maatoug**

---

## 📄 License

This project is for educational and portfolio purposes.