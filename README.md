# MERN E-Commerce Platform

A full-stack e-commerce web application built with the MERN stack (MongoDB, Express.js, React.js and Node.js). The application includes product browsing, user accounts, shopping cart and wishlist functionality, order management, and an admin area for managing store data.

> **Project note:** This repository contains a customized e-commerce project. Update the branding, screenshots, product data and configuration to match the version you have actually built. If you used an existing repository or tutorial as a starting point, acknowledge it in the Credits section below.

## Screenshots

### Home Page
![E-commerce home page](screenshots/homepage.webp)

### Product Listing — Mobiles
![Mobile product listing with category and price filters](screenshots/mobile-products.webp)

### Product Listing — Appliances
![Appliances product listing with category and price filters](screenshots/appliances.webp)

## Features

### Customer
- User registration, login and authentication.
- Browse products and view product details.
- Search and filter products.
- Add products to the shopping cart.
- Save products to a wishlist and save-for-later list.
- Place orders and view order details.
- View order history and order status.

### Admin
- Admin dashboard.
- Create, view, update and delete products.
- View and manage orders.
- Manage users and product reviews.

### Integrations
- MongoDB with Mongoose for data storage.
- Cloudinary for product image uploads.
- Stripe and/or Paytm payment integration (requires valid provider credentials).
- SendGrid or SMTP email integration (requires valid email credentials).

Some integrations require external accounts and credentials. They may not work until correctly configured.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Redux, React Router, Material UI, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Other tools | Cloudinary, Stripe, Paytm, SendGrid, Nodemailer |

## Project Structure

```text
project-root/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── seedProducts.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── actions/
│       ├── assets/
│       ├── components/
│       ├── reducers/
│       └── ...
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Requirements

Install the following before running the project:

- Node.js and npm
- MongoDB (local MongoDB or MongoDB Atlas)
- Git

## Run Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

Replace the URL and folder name with your actual GitHub repository details.

### 2. Install backend dependencies

Run this command from the project root:

```bash
npm install
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
cd ..
```

### 4. Configure environment variables

Create a local file at:

```text
backend/config/config.env
```

Use `backend/config/config.env.example` as a reference and add your own values:

```env
PORT=4000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRE=7d
COOKIE_EXPIRE=5

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

STRIPE_API_KEY=your_stripe_publishable_or_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key

SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_MAIL=your_verified_sender_email
```

Only configure the services you intend to use. Add any additional SMTP or Paytm variables required by your chosen payment/email flow. Never commit your real `config.env` file, API keys, passwords, database URI or JWT secret.

### 5. Start the backend

From the project root:

```bash
npm start
```

The backend runs on:

```text
http://localhost:4000
```

### 6. Start the frontend

Open a second terminal in the project root and run:

```bash
npm start --prefix frontend
```

The React development server normally opens at:

```text
http://localhost:3000
```

## Sample Product Data

The project includes a product seeding script:

```bash
node backend/seedProducts.js
```

Before running it, review `backend/seedProducts.js` and replace any sample administrator details with secure local test credentials. Do not publish default passwords or real user information. Run the script only against a development database.

## Environment and Security

- Keep `backend/config/config.env` private.
- Do not upload `.env` files, API keys, database credentials, tokens or private certificates.
- Use a separate development database for testing.
- Change sample administrator credentials before using the application.
- Never publish real customer or order information.

## Future Improvements

- Improve responsive layouts for mobile and tablet screens.
- Add automated tests for important customer and admin workflows.
- Improve validation, accessibility and error messages.
- Deploy the frontend and backend with production environment variables.

## Credits

If this project was developed using an existing codebase, tutorial or starter repository, acknowledge the original author and include the source URL here:

- Original source / tutorial: **ADD THE ORIGINAL SOURCE URL**
- Customizations and additional work: **ADD A SHORT, ACCURATE DESCRIPTION OF YOUR CONTRIBUTIONS**

Do not claim that third-party starter code was written entirely from scratch. Review the original repository's license and preserve any required copyright and license notices.

## Author

**DHANANJAY V LADHI**


