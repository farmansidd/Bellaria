
# Bellaria - E-commerce Web Application

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

3. **Open in browser:**
   Visit [http://localhost:3000](http://localhost:3000)

The app will redirect to the register page. All static pages are served from `/public/`.

## Prerequisites

- Node.js (v16+ recommended)
- npm

## Project Structure

```
d:/bellaria/
├── server.js              # Main Express server entry point
├── package.json           # Dependencies and scripts
├── public/                # Frontend static files (HTML, CSS, JS)
│   ├── index.html         # Landing page
│   ├── shop.html          # Shop listing
│   ├── checkout.html      # Checkout
│   ├── login.html         # User login
│   ├── register.html      # User registration
│   └── ... (more pages)   # See full list in environment details
├── server/                # Backend code
│   ├── routes/            # API routes (auth, orders, cart, admin)
│   ├── database.js        # SQLite database setup
│   └── middleware/        # Auth middleware
├── orders_dump.json       # Sample orders data
├── users_dump.json        # Sample users data
└── server/auth.db         # SQLite database file
```

## Features

- **Frontend:** Responsive HTML/CSS/JS with Bootstrap, shop, cart, checkout, order tracking, admin panel.
- **Backend:** Express.js APIs for authentication (JWT, bcrypt), orders, cart, admin.
- **Database:** SQLite (auth.db).
- **Email:** Nodemailer integration (utils/email.js).

## API Endpoints

- `/api/auth/*` - Login/Register
- `/api/cart/*` - Shopping cart
- `/api/orders/*` - Order management/tracking
- `/api/admin/*` - Admin panel

## Environment Variables (optional)

Create `.env` file:
```
PORT=3000
```

## Development

- Hot reload: `npm run dev` (uses nodemon)
- Production: `npm start`
- Static assets served automatically.

## Available Pages

- Home: http://localhost:3000/
- Shop: /shop.html
- Cart: /shopping-cart.html
- Checkout: /checkout.html
- Login: /login.html
- Order Confirmation: /order-confirmation.html
- Track Order: /track-order.html
- Admin: /admin.html

Enjoy shopping at Bellaria!

**Note:** Existing GitHub README content has been replaced with this comprehensive version including start instructions.
=======
# Bellaria
>>>>>>> 54d295ab3371bd92565f6a13bdc3ce51542fec38
