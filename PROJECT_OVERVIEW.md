# Professional Jewellery Shop Project Overview

This project is a complete professional jewellery shop website inspired by premium Indian jewellery ecommerce patterns, while keeping an original brand identity for **Aurum Palace**.

## Tech Stack

- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Database ORM: Sequelize
- Database: MySQL
- Roles: Admin, Staff, Customer
- Payment: Development mock payment flow, ready to replace with Razorpay/Cashfree/Stripe webhook flow

## Major Professional UI Improvements

- Premium maroon, ivory, gold and rose-gold colour system
- Luxury serif headings using `Cormorant Garamond` with clean `Inter` body font
- Premium Indian jewellery ecommerce layout inspiration:
  - Search-focused header with working product suggestions
  - Professional account/profile icon dropdown
  - Login and register placed inside the account menu
  - Store, wishlist, bag and account SVG icons
  - Category navigation
  - Image-rich hero banner
  - Shop by category
  - Shop by occasion
  - Premium product cards with real jewellery images
  - Product detail price breakup
  - Store locator and service booking
- Realistic local jewellery imagery generated for the project:
  - Hero bridal jewellery image
  - Diamond ring
  - Polki necklace
  - Emerald earrings
  - Temple bangles
  - Bridal set
  - Gold band
  - Jewellery workshop/service image
  - Showroom interior

## Public Screens

1. Home page
2. Product listing with search/filter/sort
3. Product detail with price breakup and delivery check
4. Services page
5. Appointment booking
6. Store locator / map / contact
7. Login
8. Register
9. Unauthorized
10. Not found

## Customer Screens

1. Customer dashboard
2. Cart
3. Checkout
4. Mock payment order placement
5. Order tracking
6. Wishlist
7. Appointments
8. Profile

## Admin Screens

1. Admin dashboard
2. Product management
3. Order management
4. User and role management
5. Service management
6. Appointment management
7. Payment monitoring
8. Customer messages
9. Reports and low stock

## Staff Screens

1. Staff dashboard
2. Assigned orders
3. Appointments
4. Daily tasks
5. Customer assistance

## Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@jewel.com | password123 |
| Staff | staff@jewel.com | password123 |
| Customer | customer@jewel.com | password123 |

## Run Project

### Backend

```bash
cd backend
cp ../.env.example .env
npm install
npm run seed
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Backend Structure

```txt
backend/src/models        Sequelize models
backend/src/controllers   Route logic
backend/src/routes        API endpoints
backend/src/middleware    Auth, roles and error handling
backend/src/seeders       Demo data
```

## Frontend Structure

```txt
frontend/src/components   Layout, route guard and reusable UI
frontend/src/context      Auth and shop state
frontend/src/data         Demo catalogue and role data
frontend/src/pages        Public, customer, admin and staff screens
frontend/public/images    Project image assets
```

## Production Suggestions

For a real launch, replace mock functionality with:

- Razorpay/Cashfree payment order creation
- Payment webhook verification
- Real image upload via Cloudinary/S3
- OTP login or email verification
- Invoice PDF generation
- Admin staff assignment workflows
- Real Google Maps API key
- Real SMS/email notifications
- Product certification file upload
- Audit logs for admin changes
