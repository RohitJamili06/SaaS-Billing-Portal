# BillFlow Pro – Role-Based SaaS Billing Portal

BillFlow Pro is an enterprise-grade Role-Based SaaS Billing Portal built on the **MERN (MongoDB, Express, React, Node.js) Stack**. The system enables organisations to manage subscriptions, generate invoices, track payment histories, and configure custom role-based access rules.

---

## 🌟 Features & Role-Based Access Control (RBAC)

The system includes strict role-based data isolation:
1. **Super Admin**: System-wide dashboard. View and edit all companies, audit platform-wide contracts, view all payments/invoices, and run database boot seed scripts.
2. **Admin**: Manage organization-specific users, upgrade/downgrade subscription cycles, generate invoices, and review billing statements.
3. **Manager**: Access organizational billing dashboards, view team invoices, and inspect analytics/revenue trends.
4. **Employee**: Access personal invoices and review current subscription status.

---

## 📂 Project Structure

```
billflow-pro/
├── backend/                  # Express REST API
│   ├── config/               # DB connections
│   ├── controllers/          # Business logic controllers
│   ├── middleware/           # Authentication & Role guards
│   ├── models/               # Mongoose DB Schemas
│   ├── routes/               # API route maps
│   ├── .env                  # Configuration variables
│   ├── server.js             # API entrypoint
│   └── package.json
├── frontend/                 # React SPA Client (Vite)
│   ├── src/
│   │   ├── assets/           # Media & icons
│   │   ├── components/       # Reusable layout cards & tables
│   │   ├── context/          # Auth state providers
│   │   ├── layouts/          # Dashboard wrapper
│   │   ├── pages/            # Core views (Login, Profile, Charts)
│   │   ├── services/         # Axios API clients
│   │   ├── App.jsx           # App Router
│   │   └── main.jsx          # Mount file
│   ├── index.html            # Entry layout
│   └── package.json
└── README.md
```

---

## ⚙️ Local Development Setup

### Prerequisite
* [Node.js](https://nodejs.org/) (v16.0.0+)
* [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally, or a MongoDB Atlas connection string.

---

### Step 1: Backend Setup

1. Open your terminal in the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create a `.env` file in the `backend/` root directory (use the template below):
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/billflow_pro
   JWT_SECRET=supersecretjwtkeyforbillflowpro12345!
   JWT_EXPIRE=30d
   NODE_ENV=development
   ```
3. Run the API server in development mode:
   ```bash
   npm run dev
   ```
   *The server will start listening at [http://localhost:5000](http://localhost:5000).*

---

### Step 2: Frontend Setup

1. Open a new terminal in the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Boot the Vite React development server:
   ```bash
   npm run dev
   ```
   *Open [http://localhost:5173](http://localhost:5173) in your browser.*

---

## ⚡ Mock Demo Data Seeding

To quickly test the application with pre-configured organizations, charts, invoices, and payments:
1. Log in as a **Super Admin** or register a new account (the first registered account automatically defaults to Super Admin).
2. On the main header, click the **Reset & Seed Demo Data** button. This will trigger a `POST /api/seed` call, clearing the database and populating it with realistic sample companies, invoices, payments, and team user roles.

### Seeded Credentials for Testing (Password: `password123`)
* **Super Admin**: `superadmin@billflow.com` (Sarah Connor)
* **Acme Logistics Admin**: `admin@acme.com` (Peter Parker)
* **Acme Logistics Manager**: `manager@acme.com` (Ned Leeds)
* **Acme Logistics Employee**: `employee@acme.com` (Gwen Stacy)
* **Stark Industries Admin**: `admin@stark.com` (Pepper Potts)

---

## 📡 API Endpoints Documentation

### Authentication Routing (`/api/auth`)
* `POST /api/auth/register` - Register user (and optional organization)
* `POST /api/auth/login` - Validate credentials and return JWT
* `GET /api/auth/profile` - Retrieve logged-in profile details (Protected)

### User Administration (`/api/users`)
* `GET /api/users` - Fetch scoped list of team users (Protected)
* `POST /api/users` - Create a team member (Protected - Admin/SuperAdmin)
* `PUT /api/users/:id` - Edit user details or role (Protected - Owner/Admin)
* `DELETE /api/users/:id` - Delete user (Protected - Admin/SuperAdmin)

### Companies Registry (`/api/companies`)
* `GET /api/companies` - Read organizational structures (Protected)
* `POST /api/companies` - Register new company (Protected - SuperAdmin)
* `PUT /api/companies/:id` - Edit company attributes (Protected - Admin/SuperAdmin)
* `DELETE /api/companies/:id` - Delete company (Protected - SuperAdmin)

### Subscriptions Management (`/api/subscriptions`)
* `GET /api/subscriptions` - View current plan contracts (Protected)
* `POST /api/subscriptions` - Upgrade or Downgrade subscription (Protected - Admin/SuperAdmin)
* `PUT /api/subscriptions/:id` - Edit subscription validity status (Protected)

### Invoices Sheets (`/api/invoices`)
* `GET /api/invoices` - List scoped invoices (Protected)
* `GET /api/invoices/:id` - Load invoice invoice items print detail (Protected)
* `POST /api/invoices` - Generate corporate invoices (Protected - Admin/SuperAdmin)
* `PUT /api/invoices/:id` - Edit status or values (Protected - Admin/SuperAdmin)

### Payment Simulators (`/api/payments`)
* `GET /api/payments` - Retrieve transactional logs (Protected)
* `POST /api/payments` - Submit mock checkout payment (Protected)

---

## 🚀 Deployment Instructions

### Database: MongoDB Atlas
1. Register a free tier cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. In the Security tab, add your server's IP address (or `0.0.0.0/0` for cloud deployment) to the IP Whitelist.
3. Obtain your connection string: `mongodb+srv://<username>:<password>@cluster.xxxx.mongodb.net/billflow_pro?retryWrites=true&w=majority`.
4. Replace `MONGO_URI` in the production environment variables with this string.

### Backend: Render
1. Create a free account on [Render](https://render.com/).
2. Click **New +** and select **Web Service**. Connect your Git repository.
3. Set the following Build/Start configurations:
   * **Environment**: `Node`
   * **Build Command**: `cd backend && npm install`
   * **Start Command**: `cd backend && node server.js`
4. Under the **Environment** tab, set all key-values defined in `backend/.env` (e.g. `JWT_SECRET`, `MONGO_URI`). Set `NODE_ENV=production`.

### Frontend: Vercel
1. Create a free account on [Vercel](https://vercel.com/).
2. Select **Add New Project** and connect your repository.
3. Configure the Project properties:
   * **Framework Preset**: `Vite`
   * **Root Directory**: `frontend`
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
4. Add the following **Environment Variable**:
   * `VITE_API_URL`: *Your Render backend URL endpoint (e.g. `https://your-billflow-api.onrender.com/api`)*.
5. Click **Deploy**.
