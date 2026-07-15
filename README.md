This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# 🛍️ E-Commerce Store

A modern, responsive e-commerce web application built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Shadcn UI**. The application consumes the **Fake Store API** to display products and includes features like product search, filtering, cart management, wishlist, and product details.

---

# 🚀 Setup Instructions

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/ecommerce.git
```

Navigate to the project folder:

```bash
cd ecommerce
```

---

## 2. Install Dependencies

```bash
npm install
```

or

```bash
yarn install
```

---

## 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_API_URL=https://fakestoreapi.com
```

---

## 4. Run the Development Server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 5. Build for Production

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

# 🏗️ Architecture Overview

The project follows the **Next.js App Router** architecture with reusable components and modular folder organization.

```
app/
│
├── page.tsx
├── shop/
├── product/
│   └── [id]/
├── cart/
├── wishlist/
├── profile/
├── contact/
│
components/
│
├── common/
├── header/
├── home/
├── product/
├── ui/
│
context/
│
├── CartContext.tsx
├── WishlistContext.tsx
│
hooks/
│
├── useCart.ts
├── useWishlist.ts
│
services/
│
├── api.ts
├── product.services.ts
│
types/
│
├── product.ts
├── cart.ts
├── wishlist.ts
│
lib/
│
├── cart-storage.ts
├── wishlist-storage.ts
```

### Application Flow

- Fake Store API provides product and category data.
- Service layer handles all API requests.
- Context API manages Cart and Wishlist globally.
- Local Storage persists Cart and Wishlist across browser refreshes.
- App Router handles page routing and dynamic product pages.
- Reusable UI components improve maintainability and scalability.

---

# 📌 Features

- Responsive Home Page
- Hero Section
- Category Highlights
- Product Listing
- Product Details Page
- Related Products
- Search by Category
- Category Filtering
- Price Sorting
- Pagination
- Shopping Cart
- Wishlist
- User Profile
- Contact Page
- Responsive Design
- Local Storage Persistence
- Fake Store API Integration

---

# 🛠️ Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Shadcn UI
- Lucide React Icons
- Context API
- Local Storage
- Fake Store API

---

# 🌐 API Used

Fake Store API

```
https://fakestoreapi.com
```

Endpoints used:

```
GET /products
GET /products/:id
GET /products/categories
```

---

# 📋 Assumptions Made

- Fake Store API is always available and returns valid product data.
- User authentication is not implemented; the profile page uses static placeholder information.
- Cart and Wishlist are stored in the browser using Local Storage instead of a backend database.
- Product search is based on category (or title, depending on implementation).
- Checkout and payment gateway integration are out of scope.
- Product stock and inventory management are not handled.
- Product reviews are displayed from the API and cannot be modified by users.
- The application is optimized for desktop, tablet, and mobile devices.

---

# 📱 Responsive Design

The application is fully responsive and supports:

- Desktop
- Laptop
- Tablet
- Mobile

using Tailwind CSS responsive utilities.

---

# 📦 Future Improvements

- User Authentication
- Order History
- Checkout Flow
- Payment Integration (Stripe/Razorpay)
- Product Reviews
- Admin Dashboard
- Dark Mode
- Product Recommendations
- Infinite Scroll
- Backend Database Integration

---

# 👩‍💻 Developed By

**Khushi Rani**

MCA Student | Full Stack Developer

```