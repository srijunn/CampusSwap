# CampusSwap - Frontend Application

This directory contains the user interface client application for the **CampusSwap** marketplace platform. The client is built using React (Single Page Application architecture) and interfaces with the Express REST API.

---

## 🏗 Frontend Structure & Pages

`
frontend/
├── public/                 # Favicons, SVG icons, HTML template, and PWA manifest
└── src/
    ├── api/
    │   └── axios.js        # Global Axios instance with JWT token interceptors
    ├── assets/
    │   └── logo.png        # Brand assets
    ├── components/
    │   └── ProtectedRoute.jsx # Route authorization guard
    ├── context/
    │   ├── AuthContext.jsx # Global user authentication state
    │   └── BookingContext.jsx # Global booking and rating states
    ├── pages/
    │   ├── Dashboard.jsx   # Landing / marketing page
    │   ├── Login.jsx       # Student authentication login form
    │   ├── Register.jsx    # User registration and verification details
    │   ├── ForgotPassword.jsx # Request reset token
    │   ├── ResetPassword.jsx  # Modify password using verification token
    │   ├── Browse.jsx      # Marketplace list, search, filter, and detail modal
    │   ├── ListingDetail.jsx # Unique listing info page
    │   ├── CreateListing.jsx # Multi-image listing creation page
    │   └── Profile.jsx     # Profile configuration and user listing dashboard
    ├── styles/             # Modular CSS stylesheets
    ├── App.js              # Application router and provider registration
    └── index.js            # React mounting entry point
`

---

## 🎨 Architecture Details

### 1. Global State Management (React Context API)
The client manages global application states using context provider wrappers:
- **AuthContext**: Manages active user objects, tokens in LocalStorage, login/logout functions, and authentication checks.
- **BookingContext**: Centralizes booking request queries, approvals, cancellations, completions, and transaction review submissions.

### 2. HTTP Request Interceptors
Outbound HTTP requests are filtered through custom Axios interceptor instances:
- **Request Interceptor**: Extracts the JSON Web Token (JWT) from LocalStorage and appends it automatically as a Bearer token inside the Authorization header.
- **Response Interceptor**: Monitors incoming responses. If the backend returns a 401 Unauthorized error (due to token expiry or invalidation), the interceptor automatically purges LocalStorage and redirects the client to the /login route.

### 3. Protected Route Guards
Private views (such as Browse, Create Listing, Profile, and Bookings) are wrapped in the <ProtectedRoute> component. If the user is unauthenticated, they are redirected to /login, safeguarding user flows from unauthorized access.

---

## ⚙ Development Setup

### Prerequisites
- Node.js (v18.0 or higher)
- NPM (v9.0 or higher)

### Installation
1. Install client dependencies:
   `ash
   npm install
   `
2. Create a .env file in this directory to specify the backend API target:
   `env
   REACT_APP_API_URL=http://localhost:5000/api
   `
3. Run the development server locally:
   `ash
   npm start
   `
   Open http://localhost:3000 to view the client in your browser.

### Production Build
To generate a production-ready optimized build bundle under /build:
`ash
npm run build
`
This minifies scripts, resolves asset chunks, and hashes filenames for performance cache-busting.
