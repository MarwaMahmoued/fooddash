# Food Ordering Web Application

A full-stack food delivery prototype built for hiring assessments. Features customer ordering flow, JWT authentication, admin dashboard, and bilingual support (English/Arabic with RTL).

## Tech Stack

**Frontend:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Lucide Icons, Context API, next-intl

**Backend:** Node.js, Express.js, JWT Authentication, REST APIs, Mock JSON data

## Project Structure

```
food-ordering-app/
├── client/          # Next.js frontend
│   └── src/
│       ├── app/           # App Router pages ([locale] routing)
│       ├── components/    # UI, layout, menu, cart, order, admin
│       ├── context/       # Auth & Cart providers
│       ├── hooks/         # Custom React hooks
│       ├── services/      # API service layer
│       ├── types/         # TypeScript interfaces
│       ├── lib/           # Utilities & fonts
│       ├── locales/       # Translation files (en, ar)
│       └── i18n/          # next-intl configuration
└── server/          # Express API
    └── src/
        ├── routes/        # API route definitions
        ├── controllers/   # Request handlers
        ├── middleware/    # JWT auth middleware
        ├── services/      # Business logic (inline in controllers)
        ├── data/          # Mock JSON data store
        └── utils/         # File store & JWT helpers
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### 1. Start the Backend

```bash
cd server
npm install
node src/seed.js    # Seed admin user (first time only)
npm run dev
```

Server runs at `http://localhost:5000`

### 2. Start the Frontend

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:3000`

## Demo Credentials

| Role     | Email              | Password  |
|----------|--------------------|-----------|
| Admin    | admin@foodapp.com  | admin123  |
| Customer | Register a new account via UI |

## API Endpoints

| Method | Endpoint                    | Auth     | Description          |
|--------|-----------------------------|----------|----------------------|
| POST   | /api/auth/register          | No       | Register user        |
| POST   | /api/auth/login             | No       | Login user           |
| GET    | /api/auth/profile           | Yes      | Get user profile     |
| GET    | /api/products               | No       | List products        |
| POST   | /api/products               | Admin    | Create product       |
| PUT    | /api/products/:id           | Admin    | Update product       |
| DELETE | /api/products/:id           | Admin    | Delete product       |
| GET    | /api/orders                 | Yes      | List orders          |
| POST   | /api/orders                 | Yes      | Create order         |
| PATCH  | /api/orders/:id/status      | Admin    | Update order status  |
| GET    | /api/orders/stats           | Admin    | Dashboard statistics |

## Features

### Customer
- Home page with hero, featured meals, categories
- Menu with search and category filter
- Shopping cart with quantity management
- JWT authentication (login/register)
- Checkout with customer info and payment options
- Order tracking with visual timeline

### Admin
- Dashboard with stats (products, orders, revenue)
- Product CRUD management
- Order management with status updates

### Localization
- English and Arabic support
- RTL layout for Arabic
- Language switcher in header

## Design

Inspired by Talabat, Uber Eats, and Deliveroo with orange primary and green accent colors.
