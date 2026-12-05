# 🎄 SecretGift – Anonymous Christmas Gift Exchange

SecretGift is a full-stack Christmas Secret Santa web application that lets friends, families, and teams organize anonymous gift exchanges with private wishlists, unique invite codes, live reveal countdowns, and a celebratory Final Reveal.

---

## ✨ Features

- **Festive Christmas UI**: Cream background with Christmas Red (`#C62828`), Forest Green (`#165B33`), Dark Green (`#0B3D2E`), and Golden Yellow (`#F8B229`) accents, animated snowfall, sparkles, and cute custom Christmas illustrations (Santa Claus, Reindeer, Snowman, Elf, Penguin, Christmas Tree, Gift Boxes, Candy Canes, and Stockings).
- **Secure Authentication**: Registration, login, logout, bcrypt password hashing, JWT token protection, and personalized Christmas character avatars.
- **Dashboard & Live Countdowns**: View total groups, active exchanges, upcoming reveal dates, and real-time countdown timers.
- **Group Management**: Create groups with a custom budget and reveal date, share automatically generated 8-character invite codes, join groups without duplicate memberships, edit/delete (creator only), or leave before assignments start.
- **Fair & Private Secret Santa Algorithm**:
  - Requires at least 3 members.
  - Guarantees every member gives and receives exactly one gift.
  - Guarantees nobody draws themselves.
  - Can only be started by the group creator and only once per group.
  - Strictly isolates each user's assignment—other pairs are never leaked by the API before Reveal Day.
- **Private Wishlists**: Full CRUD for wishlist items (name, description, optional product link, priority, and group scope). Only your assigned Secret Santa can view your wishlist.
- **Backend-Enforced Final Reveal**: Locked behind a countdown until the exact reveal date on the server (`403 Forbidden` before reveal time). Once unlocked, celebrates with animations and displays every giver-recipient pair.

---

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), React Router, Tailwind CSS, Axios, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Authentication**: JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`

---

## 📁 Project Structure

```text
secretgift/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   │   ├── christmas-hero.jpg
│   │   │   │   ├── elf-gift.jpg
│   │   │   │   ├── locked-gift.jpg
│   │   │   │   ├── penguin-gift.jpg
│   │   │   │   ├── reveal-celebration.jpg
│   │   │   │   └── wishlist-scene.jpg
│   │   │   ├── christmasImages.js
│   │   │   └── christmasTheme.js
│   │   ├── components/
│   │   │   ├── ChristmasIllustrations.jsx
│   │   │   ├── CountdownTimer.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Snowfall.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ToastContext.jsx
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── FinalRevealPage.jsx
│   │   │   ├── GroupDetailPage.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── MySecretSantaPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── WishlistPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── assignmentController.js
│   │   ├── authController.js
│   │   ├── groupController.js
│   │   └── wishlistController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Assignment.js
│   │   ├── Group.js
│   │   ├── User.js
│   │   └── Wishlist.js
│   ├── routes/
│   │   ├── assignmentRoutes.js
│   │   ├── authRoutes.js
│   │   ├── groupRoutes.js
│   │   └── wishlistRoutes.js
│   ├── tests/
│   │   └── secretgift.test.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── inviteCode.js
│   │   └── secretSanta.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
├── render.yaml
└── README.md
```

---

## ⚙️ Environment Variables

### Backend (`server/.env`)
Create `server/.env` (you can copy `server/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/secretgift
JWT_SECRET=replace_with_a_strong_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend (`client/.env`) — Optional
By default in development, Vite proxies `/api` requests to `http://localhost:5000`. If deploying separately, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🗄️ MongoDB Configuration

1. **Local MongoDB**: Ensure MongoDB Community Server is installed and running on `127.0.0.1:27017`.
   - Windows: Start the MongoDB service or run `mongod --dbpath <your-data-folder>`.
   - macOS/Linux: Run `brew services start mongodb-community` or `sudo systemctl start mongod`.
2. **MongoDB Atlas (Cloud)**: Replace `MONGO_URI` in `server/.env` with your Atlas connection string (`mongodb+srv://...`).

---

## 🚀 Step-by-Step Local Setup & Running

### 1. Install Backend Dependencies
```bash
cd secretgift/server
npm install
```

### 2. Configure Backend Environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET if needed
```

### 3. Start the Backend Server
```bash
npm run dev
# Or for production start:
# npm start
```
The API server will run at `http://localhost:5000` (health check: `GET /api/health`).

### 4. Install Frontend Dependencies
Open a new terminal window:
```bash
cd secretgift/client
npm install
```

### 5. Start the Frontend Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser!

### 6. Build Frontend for Production
```bash
cd secretgift/client
npm run build
```

---

## 🚀 Cloud Deployment (MongoDB Atlas + Render + Vercel)

### 1. Database — MongoDB Atlas
1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write access.
3. Under **Network Access**, allow access from Render (`0.0.0.0/0` or Render's outbound IPs).
4. Copy your connection string (`mongodb+srv://<user>:<password>@<cluster>.mongodb.net/secretgift?retryWrites=true&w=majority`).

### 2. Backend — Render
1. Push the `secretgift/` project to GitHub (or connect your repo in Render).
2. Create a **New Web Service** (or use the included `render.yaml` Blueprint):
   - **Root Directory**: `server` (or `secretgift/server` if `secretgift` is a subfolder of your repo)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/health`
3. Add **Environment Variables**:
   - `NODE_ENV` = `production`
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a strong random secret string
   - `JWT_EXPIRES_IN` = `7d`
   - `CLIENT_URL` = your Vercel URL (update after deploying Vercel, e.g. `https://secretgift.vercel.app`)
4. Deploy and note your Render URL (e.g. `https://secretgift-api.onrender.com`).

### 3. Frontend — Vercel
1. Import the same repository in [Vercel](https://vercel.com/).
2. Set **Root Directory** to `client` (or `secretgift/client` if `secretgift` is a subfolder of your repo).
3. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
4. Add **Environment Variable**:
   - `VITE_API_URL` = `https://your-render-service.onrender.com/api`
5. Deploy! `client/vercel.json` is already included so client-side React Router routes work on page refresh.
6. Copy your live Vercel URL back into Render's `CLIENT_URL` environment variable and redeploy/save on Render.

---

## 🧪 Running Backend Integration Tests

With MongoDB running locally on `127.0.0.1:27017`:
```bash
cd secretgift/server
npm test
```

---

## 🔐 API Endpoints Overview

- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `PUT /api/auth/profile`
- **Groups**: `GET /api/groups`, `POST /api/groups`, `POST /api/groups/join`, `GET /api/groups/:id`, `PUT /api/groups/:id`, `DELETE /api/groups/:id`, `POST /api/groups/:id/leave`
- **Assignments**: `POST /api/assignments/:groupId/assign`, `GET /api/assignments/:groupId/me`, `GET /api/assignments/:groupId/reveal`
- **Wishlists**: `GET /api/wishlists/mine`, `POST /api/wishlists`, `PUT /api/wishlists/:id`, `DELETE /api/wishlists/:id`, `GET /api/wishlists/recipient/:groupId`
