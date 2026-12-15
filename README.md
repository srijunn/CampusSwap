# 🎓 CampusSwap — Full-Stack Peer-to-Peer Campus Marketplace

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.2-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/cloud/atlas)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://campus-swap-ten.vercel.app)
[![Render](https://img.shields.io/badge/Render-Deployed-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://campusswap-49t2.onrender.com)

> **CampusSwap** is a full-stack, state-machine-driven marketplace application designed for college communities to safely trade academic textbooks, handwritten notes, electronics, housing sublets, and peer tutoring services.

🌐 **Live Demo:** [https://campus-swap-ten.vercel.app](https://campus-swap-ten.vercel.app)  
⚙️ **API Endpoint:** [https://campusswap-49t2.onrender.com](https://campusswap-49t2.onrender.com)

---

## 📋 Table of Contents
- [Key Engineering Highlights](#-key-engineering-highlights)
- [System Architecture](#-system-architecture)
- [Database Schema & Relationships](#-database-schema--relationships)
- [State Machine Booking Workflow](#-state-machine-booking-workflow)
- [API Reference](#-api-reference)
- [Security & Performance](#-security--performance)
- [Local Setup & Installation](#-local-setup--installation)
- [Deployment Stack](#-deployment-stack)

---

## ⚡ Key Engineering Highlights

- **State-Machine Transaction Lifecycle**: Built a reliable lifecycle engine (`available` ➔ `pending` ➔ `booked` ➔ `sold`) preventing race conditions and double-booking.
- **Stateless JWT Security & Role Guards**: Implemented secure token-based authentication with bcrypt password hashing (10 salt rounds) and custom Express route-guard middleware.
- **Global Axios Interceptor Architecture**: Designed an auto-refreshing request pipeline injecting Bearer tokens and automatically resolving 401 token expirations.
- **In-App Messaging & Notifications System**: Developed transactional messaging between buyers and sellers with real-time notification triggers upon status changes.
- **Production-Ready Deployment**: Configured CORS origins with trailing-slash normalization, SPA rewrite rules, and cloud deployment pipelines on **Vercel** & **Render**.

---

```mermaid
graph TD
    Client["📱 React 18 SPA (Deployed on Vercel)"] -->|HTTPS / JSON Payloads & Axios Interceptors| API["⚙️ Node.js / Express REST API (Deployed on Render)"]
    API -->|Mongoose ODM & Indexed Schemas| DB[("🗄️ MongoDB Atlas Cloud Database")]
```

### 📁 MVC Directory Structure

```text
├── backend/
│   ├── config/             # MongoDB Atlas connection & error handlers
│   ├── controllers/        # Express business logic (Auth, Listings, Bookings, Messages)
│   ├── middleware/         # JWT Verification & CORS origin normalizers
│   ├── models/             # Mongoose schemas (User, Listing, Booking, Message, Notification)
│   ├── routes/             # REST Endpoints mapped to controllers
│   ├── utils/              # Data seeding & email helpers
│   ├── render.yaml         # Render deployment blueprint
│   └── server.js           # Express entrypoint & bootstrapping
└── frontend/
    ├── public/             # PWA Manifest, favicon, & logo assets
    ├── src/
    │   ├── api/            # Axios instance with global interceptors
    │   ├── components/     # Modals, Navbar, Footer, & Protected Route Guards
    │   ├── context/        # React Context (AuthContext, BookingContext)
    │   ├── pages/          # Dashboard, Browse, CreateListing, Bookings, Profile
    │   └── styles/         # Custom CSS design system
    └── vercel.json         # SPA rewrite rule configuration
```

---

## 🗄 Database Schema & Relationships

```mermaid
erDiagram
    USER ||--o{ LISTING : "creates (1:N)"
    USER ||--o{ BOOKING : "submits (1:N)"
    LISTING ||--o{ BOOKING : "has (1:N)"
    BOOKING ||--o{ MESSAGE : "contains (1:N)"

    USER {
        string name
        string email
        string passwordHash
        string college
    }
    LISTING {
        string title
        string category
        number price
        string status
    }
    BOOKING {
        string status
        number rating
        string review
    }
    MESSAGE {
        string messageText
        datetime createdAt
    }
```

---

## 🔄 State Machine Booking Workflow

```mermaid
stateDiagram-v2
    [*] --> Available: Listing Created
    Available --> Pending: Buyer Requests Booking
    Pending --> Booked: Seller Accepts Request
    Pending --> Available: Seller Rejects / Buyer Cancels
    Booked --> Sold: Seller Completes Trade
    Sold --> [*]: Unlocks Rating & Review
```

---

## 📡 API Reference

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | /api/auth/register | Register a new student profile | No |
| POST | /api/auth/login | Authenticate & return JWT token | No |
| POST | /api/auth/forgot-password | Generate & email reset token | No |
| POST | /api/auth/reset-password/:token | Reset password using verified token | No |

### Marketplace & Listings Routes

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | /api/listings | Fetch active marketplace items | No |
| GET | /api/listings/:id | Fetch specific listing details | No |
| POST | /api/listings | Create a new listing | Yes |
| DELETE | /api/listings/:id | Delete user-owned listing | Yes |
| PATCH | /api/listings/:id/status | Update listing status | Yes |

### Transaction & Booking Routes

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | /api/bookings/request | Submit a booking request | Yes |
| POST | /api/bookings/accept | Accept buyer request | Yes |
| POST | /api/bookings/reject | Reject buyer request | Yes |
| DELETE | /api/bookings/cancel/:id | Cancel pending request | Yes |
| POST | /api/bookings/complete/:id | Complete trade & mark sold | Yes |
| POST | /api/bookings/rate/:id | Submit seller star rating | Yes |

---

## 🛡 Security & Performance

- **Stateless Authentication**: Uses signed JSON Web Tokens (JWT) stored in HTTP headers for stateless, scalable user sessions.
- **Password Security**: Enforces `bcryptjs` hashing with 10 salt rounds before storing credentials in MongoDB.
- **Anti-Mismatch CORS Safeguards**: Backend automatically normalizes trailing slashes on origin headers to prevent CORS preflight rejections across deployment environments.
- **Client Route Failover**: Configured `vercel.json` SPA rewrites to ensure direct route reloads (`/browse`, `/bookings`) resolve smoothly without 404 errors.

---

## 💻 Local Setup & Installation

### Prerequisites
- **Node.js** v18+
- **MongoDB** (Local instance or MongoDB Atlas)

### 1. Clone & Setup Backend
```bash
cd backend
npm install
```
Create a `backend/.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/campus_swap
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
FRONTEND_URL=http://localhost:3000
```
Run the development server:
```bash
npm run dev
```

### 2. Setup Frontend
```bash
cd ../frontend
npm install
```
Create a `frontend/.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```
Start the frontend React client:
```bash
npm start
```

---

## ☁️ Deployment Stack

- **Frontend**: [Vercel](https://vercel.com) (React SPA + Custom SPA Rewrites)
- **Backend**: [Render](https://render.com) (Node.js/Express REST API + Auto Health Checks)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Cloud M0 Cluster)
