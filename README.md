# 🩸 BloodConnect

### 🚀 Smart Blood Bank & Donor Matching Platform

> **Saving Lives with Technology ❤️**
> A modern web application that connects **donors, receivers, and hospitals quickly**.

---

## 🌟 Live Demo

🔗 *(Add live demo URL here if available)*

---

## 📌 Problem Statement

Finding the right blood donor in an emergency is often too slow, disorganized, and unreliable.

Current systems usually:

* ❌ Lack real-time availability
* ❌ Fail to match by blood type and location
* ❌ Do not provide a centralized hospital workflow

---

## 💡 Our Solution

**BloodConnect** is a fast, hackathon-ready platform that:

* ⚡ Matches donors with receivers by blood group and city
* 🏥 Integrates hospitals into one centralized workflow
* 🧠 Provides an AI-inspired chatbot experience for guidance
* 🚨 Supports urgent blood requests and status tracking

---

## 🧠 Key Features

### 🔍 Smart Donor Search

* Search donors by **blood group + city**
* Displays relevant contact information
* Designed for fast emergency access

### 🧑‍⚕️ Donor Registration

* Simple donor signup flow
* Tracks last donation and contact details
* Supports donor availability status

### 🩸 Blood Request System

* Submit emergency or normal requests
* Includes patient, hospital, and contact details
* Clear request status indicators

### 🏥 Hospital Integration

* Hospital registration page
* Centralized access to donor and request records

### 📊 Dashboard

* View donors, requests, and hospitals in one place
* Real-time counts and summary cards
* Data display designed for quick decision making

### 🤖 BloodBot AI

* Provides guidance on eligibility and compatibility
* Simulates an intelligent assistant for users
* Useful for fast blood donation guidance

### 🌙 Dark Mode

* Modern theme toggle for comfortable viewing

### 👤 Authentication Flow

* Signup/Login pages
* Demo user session handling via local storage

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3 (responsive, modern UI)
* JavaScript (Vanilla JS)

### Backend

* Node.js
* Express
* Simple API routes in `server/server.js`

### Storage

* LocalStorage for demo data
* `.env` for environment config
* Future: MongoDB / Firebase / real database

---

## 🧱 Project Structure

```text
Bloodbank-Project/
├── admin-login.html
├── dashboard.html
├── donate.html
├── hospital.html
├── index.html
├── login.html
├── request.html
├── signup.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── auth.js
│   ├── chatbot.js
│   ├── darkmode.js
│   ├── dashboard.js
│   ├── donate.js
│   ├── hospital.js
│   ├── request.js
│   └── search.js
└── server/
    ├── server.js
    ├── package.json
    └── .env
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/Bloodbank-Project.git
cd Bloodbank-Project
```

### 2️⃣ Install backend dependencies

```bash
cd server
npm install
```

### 3️⃣ Create local environment file

Create `server/.env` with:

```env
PORT=4000
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

### 4️⃣ Run the app

```bash
cd server
npm run dev
```

Open your browser at `http://localhost:4000`

---

## 🔐 Notes

* `.env` is local only and should not be committed
* Backend currently provides demo APIs
* Layer in real database and authentication for production

---

## 🏆 Why This Project Works for Hackathons

* ✅ Real social impact problem
* ✅ Clean UI and fast MVP delivery
* ✅ Simple architecture for quick iteration
* ✅ Easy to extend with AI, database, and hospital workflows

---

## ❤️ Contribution

Contributions are welcome! Fork, improve, and submit pull requests.

---

## 📜 License

This project is open-source under the **MIT License**.

---

## 💬 Final Note

> “One donation can save multiple lives.
> Technology can help make it faster.”
