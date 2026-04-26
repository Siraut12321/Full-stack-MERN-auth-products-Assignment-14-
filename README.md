# Full Stack MERN Auth Products

A full stack web application built with the MERN stack (MongoDB, Express, React, Node.js) featuring JWT-based authentication and a fully protected product management dashboard.

---

## 🚀 Live Demo

> Frontend & Backend deployment coming soon (Vercel / Render)

---

## 📸 Screenshots

| Register | Login | Products |
|----------|-------|----------|
| ![Register](#) | ![Login](#) | ![Products](#) |

---

## ✨ Features

- 🔐 User Registration & Login with JWT authentication
- 🛡️ Protected routes — redirect to login if not authenticated
- 💾 Token stored in localStorage — login persists on page refresh
- 📦 Full product CRUD — Create, Read, Update, Delete
- 👤 User-scoped products — each user sees only their own products
- ⚡ Loading states on all async operations
- ❌ Error messages from API displayed on UI
- 🎨 Responsive UI built with Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version |
|------------|---------|
| React | 19 |
| React Router DOM | 7 |
| Axios | 1.15 |
| Tailwind CSS | 3.4 |
| Vite | 8 |

### Backend
| Technology | Version |
|------------|---------|
| Node.js | - |
| Express | 4.19 |
| MongoDB Atlas | - |
| Mongoose | 8.4 |
| JSON Web Token | 9 |
| bcryptjs | 2.4 |
| dotenv | 16 |
| nodemon | 3.1 |

---

## 📁 Folder Structure

```
Full-stack-MERN-auth-products/
│
├── backend/
│   ├── app.js
│   ├── package.json
│   ├── .env
│   └── src/
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── productController.js
│       ├── middlewares/
│       │   └── authMiddleware.js
│       ├── models/
│       │   ├── User.js
│       │   └── Product.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── productRoutes.js
│       └── utils/
│           └── generateToken.js
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       │   └── ProtectedRoute.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Products.jsx
│       │   ├── AddProduct.jsx
│       │   └── EditProduct.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       └── main.jsx
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/Siraut12321/Full-stack-MERN-auth-products-Assignment-14-.git
cd Full-stack-MERN-auth-products-Assignment-14-
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=8000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend:
```bash
npm run dev
```
Backend runs on → `http://localhost:8000`

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on → `http://localhost:5173`

---

## 🔌 API Endpoints

### Auth Routes — `/api/auth`

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user, returns JWT | ❌ |
| GET | `/api/auth/me` | Get logged-in user info | ✅ |

### Product Routes — `/api/products`

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| GET | `/api/products` | Get all products | ✅ |
| POST | `/api/products` | Create new product | ✅ |
| GET | `/api/products/:id` | Get single product | ✅ |
| PUT | `/api/products/:id` | Update product | ✅ |
| DELETE | `/api/products/:id` | Delete product | ✅ |

### Sending Token in Requests
```
Authorization: Bearer <your_token>
```

---

## 🔐 Authentication Flow

```
User Registers → Redirected to Login
       ↓
User Logs In → JWT Token saved to localStorage
       ↓
Token sent in every API request header
       ↓
Protected routes check token → Allow or Redirect to /login
       ↓
User Logs Out → Token removed from localStorage
```

---

## 📄 Pages

| Route | Page | Protected |
|-------|------|-----------|
| `/register` | Register | ❌ |
| `/login` | Login | ❌ |
| `/products` | Products List | ✅ |
| `/add-product` | Add Product | ✅ |
| `/edit-product/:id` | Edit Product | ✅ |

---

## 🧪 Testing with Postman

1. **Register** — `POST /api/auth/register` with `{ name, email, password }`
2. **Login** — `POST /api/auth/login` with `{ email, password }` → copy the token
3. **Add Header** — `Authorization: Bearer <token>` for all protected routes
4. **Products** — `GET /api/products` to fetch, `POST /api/products` to create

---

## 🌐 Deployment

- Frontend → [Vercel](https://vercel.com)
- Backend → [Render](https://render.com)

---

## 👨‍💻 Author

**Siraut** — [GitHub](https://github.com/Siraut12321)

---

## 📝 License

This project is for educational purposes as part of the Uptech Course — Assignment 14.
