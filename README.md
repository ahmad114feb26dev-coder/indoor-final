# The Crease Arena — Indoor Cricket, Badminton & Bowling-Net Platform + Admin Panel

A production-ready full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application and administrative suite for booking indoor cricket nets, BWF synthetic badminton courts, fast-bowling radar lanes, and practice match venues under stadium LED floodlights in DHA Lahore, Pakistan.

---

## Key Features & Specifications

### 1. Visual Design & Theme
- **Strict 3-Color Palette:** `#0D0D0D` (Arena Black), `#FFFFFF` (White), and `#3AE57F` (Brand Green).
- **Signature Visual Motif:** Stadium floodlight radial neon glow behind hero sections and active time-slot buttons.
- **Cricket Seam Dividers:** Subtle dashed seam-stitch section dividers.
- **Scoreboard Typography:** Athletic display font ("Anton") paired with Tabular-nums for prices and countdown digits.

### 2. Core Booking Engine
- **4 Bookable Modules:** Cricket Nets, Badminton Court, Bowling Net, Practice Match Venue.
- **4-Step Pipeline:** Sport Selector -> Package Tier (Pro / Best / VIP) -> Horizontal 14-Day Date Strip -> Interactive Time Slot Grid.
- **Atomic Slot Generator:** Prevents double-booking race conditions.
- **Inline Auth Prompt:** Smooth authentication modal triggering during reservation confirmation.
- **Pay at Venue v1:** Unpaid booking status structure built for plug-and-play payment gateway integration.

### 3. Comprehensive Admin Panel (`/admin`)
Includes 10 complete management screens protected by JWT role-based access control:
1. **Dashboard:** Analytics metrics, revenue estimate, and sport occupancy breakdown.
2. **Bookings Ledger:** Filterable ledger, status updates, and manual walk-in/phone booking creator.
3. **Slots & Schedule Manager:** Bulk 14-day slot generator and maintenance block toggle.
4. **Sports Modules CRUD:** Edit operating hours, slot durations, and sports details.
5. **Packages CRUD:** Manage Pro, Best, VIP pricing tiers per sport.
6. **Users Directory:** Manage registered users and account status toggles.
7. **Blog CMS:** Write, edit, publish, or draft coaching articles.
8. **Gallery Manager:** Upload images via Multer with category tags.
9. **Contact Inbox:** Manage customer inquiries and read status.
10. **Admin Account:** Modify administrator profile and password settings.

---

## Tech Stack

- **Frontend:** React 18 (Vite), React Router v6, Context API, Axios (with interceptors for JWT attach & silent refresh), Tailwind CSS, Lucide Icons, React Toastify.
- **Backend:** Node.js, Express.js, Mongoose ODM.
- **Database:** MongoDB.
- **Authentication & Security:** JWT (Access + httpOnly Refresh Cookie), Bcryptjs, Nodemailer (Email OTP with console fallback), Helmet, CORS, Express Rate Limit, Express Mongo Sanitize.

---

## Installation & Setup Guide

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB running locally on `mongodb://localhost:27017` or a MongoDB Atlas URI.

### 2. Environment Variables Setup
Create `.env` inside `/server/.env` or root directory using `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/indoor-arena
JWT_ACCESS_SECRET=access_secret_key_antigravity_123
JWT_REFRESH_SECRET=refresh_secret_key_antigravity_456
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
BCRYPT_SALT_ROUNDS=10
CLIENT_URL=http://localhost:5173
ADMIN_SEED_EMAIL=admin@example.com
ADMIN_SEED_PASSWORD=ChangeMe123!
```

### 3. Install Dependencies
Run the following from the root directory:

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 4. Seed Initial Database Data
Populate the default Admin account, 4 Sports modules, Pro/Best/VIP packages, 14 days of time slots, blog posts, and gallery images:

```bash
cd server
npm run seed
```

*Seeded Admin Credentials:*
- **Email:** `admin@example.com`
- **Password:** `ChangeMe123!`

### 5. Running the Application

**Start Backend Server (Port 5000):**
```bash
cd server
npm run dev
```

**Start Frontend Client (Port 5173):**
```bash
cd client
npm run dev
```

Open your browser at `http://localhost:5173` to explore the public booking site or `http://localhost:5173/admin` for the admin management portal.

---

## Regional & Product Defaults
- **Location:** Lahore, Punjab, Pakistan (`Asia/Karachi` timezone).
- **Currency:** PKR (`Rs. X,XXX`).
- **Phone Format:** Pakistan standard (`+92 300 1234567`).
- **OTP Verification:** Email delivery via Nodemailer with automatic console fallback if SMTP parameters are omitted.
