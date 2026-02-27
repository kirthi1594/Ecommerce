# ShopHub — E-Commerce Product Catalog

Full-stack e-commerce application built with **Express + MongoDB** (backend) and **React + Vite + Tailwind CSS** (frontend).

## Features

- JWT authentication (register/login/logout)
- Role-based access control (User / Admin)
- Product listing with search, filtering, sorting, pagination
- Product detail page with image gallery
- Product reviews (one per user)
- Shopping cart with localStorage persistence
- Mock checkout → order creation
- Order history per user
- Admin dashboard: product CRUD, order status management

## Quick Start

### Prerequisites
- Node.js >= 18
- MongoDB running locally on port 27017

### 1. Backend

```bash
cd backend
npm install
# Copy and edit .env if needed
cp .env.example .env
# Seed the database (20 products + 2 users)
npm run seed
# Start dev server
npm run dev
```

Backend runs on **http://localhost:5000**

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**

## Demo Accounts

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@ecommerce.com    | admin123  |
| User  | user@ecommerce.com     | user123   |

## API Reference

| Method | Endpoint                   | Auth     | Description              |
|--------|----------------------------|----------|--------------------------|
| POST   | /api/auth/register         | Public   | Register user            |
| POST   | /api/auth/login            | Public   | Login                    |
| GET    | /api/auth/me               | User     | Get current user         |
| GET    | /api/products              | Public   | List products (paginated)|
| GET    | /api/products/categories   | Public   | List categories          |
| GET    | /api/products/:id          | Public   | Product detail           |
| POST   | /api/products              | Admin    | Create product           |
| PUT    | /api/products/:id          | Admin    | Update product           |
| DELETE | /api/products/:id          | Admin    | Delete product           |
| POST   | /api/reviews/:productId    | User     | Add review               |
| GET    | /api/orders/myorders       | User     | My orders                |
| POST   | /api/orders                | User     | Place order              |
| GET    | /api/orders/:id            | User     | Order detail             |
| GET    | /api/orders                | Admin    | All orders               |
| PUT    | /api/orders/:id/status     | Admin    | Update order status      |

### Product Query Params

```
GET /api/products?search=laptop&category=Electronics&minPrice=100&maxPrice=1000&rating=4&sort=price-asc&page=1&limit=12
```

## Project Structure

```
ecommerce-catalog/
├── backend/
│   ├── config/db.js
│   ├── controllers/    # authController, productController, orderController, reviewController
│   ├── middleware/     # authMiddleware, adminMiddleware, errorMiddleware
│   ├── models/         # User, Product, Order
│   ├── routes/         # authRoutes, productRoutes, orderRoutes, reviewRoutes
│   ├── utils/          # generateToken, seedData
│   └── server.js
└── frontend/src/
    ├── api/            # axiosInstance + API modules
    ├── components/     # layout, products, cart, reviews, ui
    ├── context/        # AuthContext, CartContext
    ├── hooks/          # useProducts
    └── pages/          # all pages + admin/
```

## Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```
