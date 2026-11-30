# MarketPro — Full-Stack Multi-Vendor E-Commerce Marketplace

A modern, responsive, full-stack multi-vendor e-commerce platform built with **Next.js 14**, **Tailwind CSS**, **Node.js / Express**, and **MongoDB** (with automatic in-memory store fallback in dev).

## Features
- **18 Marketplace Departments & Mega Menu**: Interactive 18-category icon strip, expandable Mega Menu with sub-categories, live search autocomplete, and multi-facet sidebar filters (department, sub-category, vendor, max price slider, rating, in-stock toggle, and sorting).
- **Flash Deals & Hero Slider**: Multi-slide hero carousel and Flash Deals showcase with live countdown timer.
- **Multi-Vendor Cart & Split Checkout**: Slide-over cart drawer with coupon validation (`WELCOME15`, `SAVE25`), free shipping threshold ($50+), and automatic vendor sub-order splitting with server-side stock deduction and commission calculation.
- **Vendor Seller Center**: Switch between verified stores, publish new product listings, manage store inventory, fulfill sub-orders (`Confirmed` → `Processing` → `Shipped` → `Delivered`), and request wallet payouts.
- **Admin Governance Panel**: View platform GMV & commissions, approve/suspend vendors, adjust global commission rate, inspect active promo coupons, and export CSV order reports.
- **User Authentication & Account**: JWT + bcrypt auth (`/login`, `/register`, `/account`), product reviews (`/product/[slug]`), wishlist, side-by-side product comparison, dark mode toggle, and support contact form.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS
- **Backend**: Node.js, Express, Mongoose (with in-memory dev fallback)
- **Auth**: JWT + bcryptjs

## Getting Started

### 1. Backend
```bash
cd backend
npm install
npm run seed   # Optional when MongoDB is running locally
npm run dev    # Runs on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev    # Runs on http://localhost:3000
```

## Demo Credentials & Coupons
- **Customer**: `alex@marketpro.com` / `password123`
- **Admin**: `admin@marketpro.com` / `admin123`
- **Promo Codes**: `WELCOME15` (15% OFF), `SAVE25` ($25 OFF)
