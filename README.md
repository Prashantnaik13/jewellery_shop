# Jewellery Shop Full Stack Website

A professional real-world style jewellery shop build with a premium maroon/gold/ivory UI inspired by modern Indian jewellery ecommerce patterns.

- **Frontend:** React + Vite + React Router
- **Backend:** Node.js + Express
- **ORM / Database:** Sequelize + MySQL
- **Roles:** Admin, Staff, Customer
- **Features:** login/register, image-rich products, services, cart, wishlist, checkout, payment simulation, orders, appointments, map/store location, admin management, staff workflow, reports and customer messages.
- **Design:** luxury fonts, professional header/navigation, real-looking local imagery, product filters, premium cards, price breakup and responsive dashboard screens.

## Demo login accounts

After running the seed script:

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@jewel.com | password123 |
| Staff | staff@jewel.com | password123 |
| Customer | customer@jewel.com | password123 |

The React UI also contains demo fallback accounts so you can preview screens even before MySQL is configured.

## Project structure

```txt
backend/
  src/config/database.js
  src/models/            Sequelize models and associations
  src/controllers/       Business logic
  src/routes/            Express route files
  src/middleware/        Auth, role guard, errors
  src/seeders/seed.js    Demo database data
frontend/
  src/pages/             All customer/admin/staff screens
  src/context/           Auth and shop state
  src/components/        Layout and reusable UI
```

## Run locally

### 1. Create MySQL database

```sql
CREATE DATABASE jewellery_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend

```bash
cd backend
cp ../.env.example .env
npm install
npm run seed
npm run dev
```

Backend runs on `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Payment note

This build includes a safe **mock payment flow** for development:

1. Customer places order from checkout.
2. Order gets a pending payment record.
3. Mock payment confirmation marks payment as `success` and order as `confirmed`.

For production, replace `paymentController.mockPay` with Razorpay/Cashfree/Stripe server-side order creation and webhook verification.

## Main website flow

1. Visitor opens Home, Products, Services, Store Map.
2. Visitor registers/logs in as Customer.
3. Customer adds jewellery to cart/wishlist.
4. Customer checks out with address and payment method.
5. Customer tracks orders and books services appointments.
6. Admin manages products, users, services, appointments, payments, messages and reports.
7. Staff handles assigned orders, appointments and daily tasks.
