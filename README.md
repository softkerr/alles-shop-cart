## 🏗️ Project Structure

```
alles-shop-cart/
├── packages/
│   ├── frontend/              # Next.js frontend application
│   │   ├── components/        # React components
│   │   ├── lib/              # API utilities
│   │   ├── pages/            # Next.js pages
│   │   └── styles/           # CSS styles
│   └── backend/              # Express.js backend API
│       ├── src/
│       │   ├── config/       # Database configuration
│       │   ├── models/       # Mongoose models
│       │   ├── routes/       # API routes
│       │   └── scripts/      # Utility scripts
│       └── package.json
├── package.json              # Root package.json with workspaces
└── README.md
```

## 🛠️ Tech Stack

### Frontend

- **Next.js 14** - React framework for production
- **Tailwind CSS** - Utility-first CSS framework
- **PropTypes** - Runtime type checking for React props
- **React Hot Toast** - Toast notifications
- **React 18** - UI library

### Backend

- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Express Session** - Session management
- **Express Validator** - Request validation
- **Bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **MongoDB** >= 5.0 (local or Atlas)
- **npm** or yarn

### Installation

1. **Clone the repository:**

```bash
cd alles-shop-cart
```

2. **Install dependencies:**

```bash
npm install
```

3. **Set up environment variables:**

Backend `.env` file (`packages/backend/.env`):

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/allesgut-shop
SESSION_SECRET=your-secret-key-here
NODE_ENV=development
```

Frontend `.env.local` file (`packages/frontend/.env.local`):

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

4. **Start MongoDB:**

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas cloud database
```

5. **Seed the database:**

```bash
npm run seed --workspace=packages/backend
```

### Running the Application

#### Development Mode (Full Stack)

```bash
npm run dev
```

This starts:

- **Frontend** on http://localhost:3000
- **Backend** on http://localhost:4000

#### Run Separately

```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

### Production Build

```bash
# Build frontend
npm run build

# Start production servers
npm run start:frontend
npm run start:backend
```

## 🔌 API Endpoints

### Products API

| Method | Endpoint                           | Description                     |
| ------ | ---------------------------------- | ------------------------------- |
| GET    | `/api/products`                    | Get all products (with filters) |
| GET    | `/api/products/:id`                | Get product by ID               |
| GET    | `/api/products/category/:category` | Get products by category        |
| POST   | `/api/products`                    | Create product (admin)          |
| PUT    | `/api/products/:id`                | Update product (admin)          |
| DELETE | `/api/products/:id`                | Delete product (admin)          |

**Query Parameters for GET /api/products:**

- `category` - Filter by category
- `search` - Search in name/description
- `minPrice`, `maxPrice` - Price range
- `inStock` - Only in-stock items
- `page`, `limit` - Pagination
- `sort` - Sort order

### Cart API

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| GET    | `/api/cart`        | Get current cart      |
| POST   | `/api/cart/add`    | Add item to cart      |
| PUT    | `/api/cart/update` | Update item quantity  |
| DELETE | `/api/cart/remove` | Remove item from cart |
| DELETE | `/api/cart/clear`  | Clear entire cart     |
| POST   | `/api/cart/coupon` | Apply coupon code     |
| DELETE | `/api/cart/coupon` | Remove coupon         |

### Orders API

| Method | Endpoint                          | Description                 |
| ------ | --------------------------------- | --------------------------- |
| POST   | `/api/orders/checkout`            | Create order (checkout)     |
| GET    | `/api/orders/:orderNumber`        | Get order by number         |
| GET    | `/api/orders/session/history`     | Get session order history   |
| GET    | `/api/orders`                     | Get all orders (admin)      |
| PATCH  | `/api/orders/:orderNumber/status` | Update order status (admin) |

## 💳 Coupon Codes

Available test coupons:

- `ALLESGUT10` - 10% discount
- `ALLESGUT20` - 20% discount
- `WELCOME15` - 15% discount

## 🎨 Product Categories

- **Color** 🌈 - Color detergents
- **Universal** ⚡ - Universal detergents
- **Sensitive** 🌿 - Sensitive skin formulas
- **Stain Remover** ✨ - Stain removers
- **Softener** 🌸 - Fabric softeners
- **Sport** 💪 - Sports detergents

## 📊 Database Models

### Product

- Name, description, price
- Stock tracking
- Category classification
- Discount system
- Ratings

### Cart

- Session-based storage
- Item management
- Coupon application
- Auto-expiration (7 days)

### Order

- Auto-generated order numbers
- Customer information
- Pricing breakdown
- Order status tracking
- Payment status

### User

- Email authentication
- Password hashing
- Address storage
- Order history

## 🔧 Configuration

### Frontend Configuration

**Tailwind** (`tailwind.config.js`):

- Custom AllesGut brand colors
- Responsive breakpoints
- Custom utility classes

**Next.js** (`next.config.js`):

- Standalone output mode
- React strict mode
- Image optimization

### Backend Configuration

**Database**:

- MongoDB connection with retry logic
- Session store with MongoDB
- Automatic TTL indexes

**Session**:

- 7-day expiration
- HTTP-only cookies
- Secure cookies in production

## 🚢 Deployment

### Frontend (Vercel)

```bash
cd packages/frontend
vercel deploy
```

Set environment variables in Vercel dashboard:

- `NEXT_PUBLIC_API_URL` - Your backend API URL

### Backend (Railway/Heroku)

```bash
cd packages/backend
# Deploy to your platform
```

Set environment variables:

- `MONGODB_URI` - MongoDB Atlas connection string
- `SESSION_SECRET` - Secure random string
- `NODE_ENV` - production
- `FRONTEND_URL` - Your frontend URL

### Database (MongoDB Atlas)

1. Create free cluster at https://cloud.mongodb.com
2. Get connection string
3. Update `MONGODB_URI` in backend `.env`
4. Run seed script

## 📝 Development Notes

- **No TypeScript** - Pure JavaScript with PropTypes
- **Monorepo** - npm workspaces structure
- **Database** - MongoDB with Mongoose ODM
- **Sessions** - Persistent cart across page reloads
- **Validation** - Express-validator on all endpoints
- **Error Handling** - Centralized error handling
- **German UI** - Optimized for German market
- **Mobile First** - Responsive Tailwind design

## 🧪 Testing

### Seed Sample Data

```bash
npm run seed --workspace=packages/backend
```

### Test Workflow

1. Browse products
2. Add items to cart
3. Apply coupon code
4. Proceed to checkout
5. Complete order
6. View order confirmation

## 🔐 Security Features

- Password hashing with bcrypt
- Session management
- CORS configuration
- Input validation
- MongoDB injection prevention
- HTTP-only cookies

## 🌐 Micro Frontend Integration

Can be integrated into legacy systems via:

- **Standalone** - Separate application
- **Iframe** - Embedded widget
- **Module Federation** - Webpack 5
- **API Integration** - Headless commerce
