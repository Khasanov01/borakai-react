# Borakai — React & TypeScript Storefront

Customer-facing storefront for **Borakai**, a full-stack restaurant ordering web application.

- **Live App:** https://borakai-react.vercel.app
- **Backend API Repository:** https://github.com/Khasanov01/borakai

> *Note: The backend is hosted on Render's free tier, so the first API load after inactivity may take ~45 seconds to wake up.*

## Features
- **Menu & Search:** Browse dishes by category, sort by popularity/price/date, search items, and inspect dish details.
- **Shopping Cart:** Persistent cart with add, remove, quantity controls, and checkout flow.
- **Authentication:** Signup, login, logout, and profile updates synced with `HttpOnly` JWT cookies.
- **Order Tracking:** View active, paused, and completed orders tied to the signed-in account.

## Tech Stack
- **Framework:** React 18, TypeScript, Vite
- **State Management:** Redux Toolkit (`createSlice`, `reselect`), React Context API
- **UI & Networking:** Material UI (MUI), Axios, React Router
- **Deployment:** Vercel (with SPA rewrites via `vercel.json`)

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and point `VITE_APP_API_URL` to your running Borakai backend:
   ```bash
   cp .env.example .env
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Type-check and build for production**
   ```bash
   npm run build
   ```
