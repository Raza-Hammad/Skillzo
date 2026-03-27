# Skillzo — Freelance Services Marketplace

Skillzo is a full-featured **freelance services marketplace** built with React. It lets buyers discover and purchase skill-based services ("gigs") from sellers, with real-time messaging, Stripe payments, and Cloudinary-powered image uploads.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
   - [Prerequisites](#prerequisites)
   - [Installation](#installation)
   - [Environment Variables](#environment-variables)
   - [Running the App](#running-the-app)
5. [Available Scripts](#available-scripts)
6. [Pages & Routes](#pages--routes)
7. [Components](#components)
8. [State Management & Data Fetching](#state-management--data-fetching)
9. [Authentication](#authentication)
10. [API Reference](#api-reference)
11. [Payment Integration (Stripe)](#payment-integration-stripe)
12. [Image Uploads (Cloudinary)](#image-uploads-cloudinary)
13. [Database Models](#database-models)
14. [Deployment](#deployment)
15. [Contributing](#contributing)

---

## Features

| Feature | Description |
|---|---|
| 🔍 **Browse & Search Gigs** | Filter by category, price range, and sort by popularity or newest |
| 🛒 **Gig Detail Pages** | View full service descriptions, gallery images, and seller reviews |
| ✍️ **Create & Manage Gigs** | Sellers can add, view, and delete their own service listings |
| 💳 **Stripe Payments** | Secure checkout with real-time payment confirmation |
| 💬 **Messaging** | Buyer–seller direct messaging with read/unread status tracking |
| 📦 **Orders** | Buyers and sellers can view their order history |
| 🌟 **Reviews** | Star ratings and written reviews attached to each gig |
| 👤 **Authentication** | JWT-based register, login, and logout for buyers and sellers |
| ☁️ **Image Hosting** | Cover and gallery images uploaded directly to Cloudinary |
| 📱 **Responsive Design** | Mobile-friendly layout with SCSS-powered styles |

---

## Tech Stack

### Frontend

| Category | Library / Tool | Version |
|---|---|---|
| Framework | React | 18.2.0 |
| Build Tool | Vite | 6.3.5 |
| Styling | Sass / SCSS | 1.70.0 |
| Routing | React Router DOM | 6.21.3 |
| Data Fetching | TanStack React Query | 5.18.1 |
| HTTP Client | Axios | 1.6.7 |
| Payments | @stripe/react-stripe-js + @stripe/stripe-js | 2.4.0 |
| Carousel | infinite-react-carousel | 1.2.11 |
| Mobile Nav | react-burger-menu | 3.0.9 |
| Loading States | react-shimmer-effects | 1.0.3 |
| Notifications | react-toastify | 10.0.4 |
| Date Formatting | moment | 2.30.1 |
| Linting | ESLint + eslint-plugin-react | 8.56.0 |

### External Services

| Service | Purpose |
|---|---|
| **Cloudinary** | Image uploads (cover photo + gig gallery) |
| **Stripe** | Payment processing |
| **Google Fonts** | Poppins + Lobster typefaces |

### Backend (separate project)

The frontend communicates with a **Node.js / Express** REST API backed by a **MongoDB** database. The backend handles authentication, gig CRUD, orders, messaging, and Stripe webhooks.

---

## Project Structure

```
Skillzo/
├── index.html               # Vite HTML entry point
├── vite.config.js           # Vite configuration
├── .eslintrc.json           # ESLint rules
├── package.json             # Dependencies & npm scripts
│
├── public/
│   └── img/                 # Static images & icons
│
└── src/
    ├── main.jsx             # React DOM root render
    ├── App.jsx              # Router setup & route definitions
    ├── app.scss             # Global styles
    ├── data.js              # Static seed data (category cards, demo gigs)
    │
    ├── components/          # Reusable UI components
    │   ├── Navbar/
    │   ├── footer/
    │   ├── featured/        # Hero section on Home page
    │   ├── catCard/         # Category card thumbnail
    │   ├── gigCard/         # Gig listing card
    │   ├── projectCard/     # Project showcase card
    │   ├── slide/           # Carousel slide wrapper
    │   ├── trustedBy/       # "Trusted by" brand logos section
    │   ├── review/          # Single review item
    │   ├── reviews/         # Review list + add-review form
    │   └── checkoutForm/    # Stripe Elements checkout form
    │
    ├── pages/               # Route-level page components
    │   ├── home/            # Landing page
    │   ├── gigs/            # Browse & search gigs
    │   ├── gig/             # Single gig detail
    │   ├── add/             # Create a new gig (sellers)
    │   ├── myGigs/          # Manage your own gigs (sellers)
    │   ├── login/
    │   ├── register/
    │   ├── orders/          # Order history
    │   ├── messages/        # Conversation list
    │   ├── message/         # Single conversation thread
    │   ├── pay/             # Stripe checkout page
    │   └── success/         # Post-payment confirmation
    │
    ├── reducers/
    │   └── gigReducer.js    # useReducer for gig creation form state
    │
    └── utils/
        ├── newRequest.js    # Axios instance with JWT auth interceptor
        ├── upload.js        # Cloudinary direct-upload helper
        └── getCurrentUser.js
```

---

## Getting Started

### Prerequisites

- **Node.js** v14 or higher
- **npm** v7 or higher (or Yarn / pnpm)
- A running **backend API server** (provides the REST endpoints listed in [API Reference](#api-reference))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Raza-Hammad/Skillzo.git
cd Skillzo

# 2. Install dependencies
npm install
```

### Environment Variables

Create a `.env` or `.env.local` file in the project root. Vite automatically loads both; `.env.local` is preferred for machine-specific secrets and is ignored by Git (`.gitignore` already lists `.env`):

```env
# URL of the backend API server
VITE_BACKEND_URL=http://localhost:5000

# URL of this frontend (used by Stripe for post-payment redirect)
VITE_FRONTEND_URL=http://localhost:5173
```

| Variable | Required | Description |
|---|---|---|
| `VITE_BACKEND_URL` | ✅ | Base URL of the Express backend |
| `VITE_FRONTEND_URL` | ✅ | Base URL of this frontend (for Stripe redirect) |

> **Note:** All Vite environment variables must be prefixed with `VITE_` to be exposed to the browser bundle.

### Running the App

```bash
# Start the development server (hot-reloading on http://localhost:5173)
npm run dev
```

---

## Available Scripts

| Script | Command | Description |
|---|---|---|
| `dev` | `vite` | Start Vite dev server with HMR |
| `build` | `vite build` | Create an optimized production build in `/dist` |
| `preview` | `vite preview` | Locally preview the production `/dist` build |

```bash
npm run dev       # http://localhost:5173
npm run build     # outputs to /dist
npm run preview   # preview the /dist build
```

---

## Pages & Routes

| Path | Component | Auth Required | Description |
|---|---|---|---|
| `/` | `Home` | ❌ | Landing page with hero, categories, and featured gigs |
| `/gigs` | `Gigs` | ❌ | Browse/search all gigs with filters |
| `/gig/:id` | `Gig` | ❌ | Single gig detail with gallery, reviews, and purchase button |
| `/add` | `Add` | ✅ Seller | Create a new gig listing |
| `/myGigs` | `MyGigs` | ✅ Seller | View and delete your own gigs |
| `/orders` | `Orders` | ✅ | View your purchase/sales order history |
| `/messages` | `Messages` | ✅ | List of all conversations |
| `/message/:id` | `Message` | ✅ | Single conversation thread |
| `/pay/:id` | `Pay` | ✅ | Stripe checkout for a specific gig |
| `/success` | `Success` | ✅ | Post-payment confirmation page |
| `/login` | `Login` | ❌ | Login form |
| `/register` | `Register` | ❌ | Registration form |

---

## Components

| Component | Location | Purpose |
|---|---|---|
| `Navbar` | `components/Navbar` | Top navigation bar with auth links and search |
| `Footer` | `components/footer` | Site-wide footer with links and social icons |
| `Featured` | `components/featured` | Hero banner on the Home page |
| `TrustedBy` | `components/trustedBy` | Brand logos strip ("Trusted by leading companies") |
| `Slide` | `components/slide` | Infinite carousel wrapper for category cards |
| `CatCard` | `components/catCard` | Single category thumbnail card |
| `GigCard` | `components/gigCard` | Gig listing preview card |
| `ProjectCard` | `components/projectCard` | Project showcase card |
| `Review` | `components/review` | Single review item (stars + text) |
| `Reviews` | `components/reviews` | Review list + add-review form |
| `CheckoutForm` | `components/checkoutForm` | Stripe Elements payment form |

---

## State Management & Data Fetching

### Global State

User session data (`currentUser`) is persisted in **localStorage** and read throughout the app:

```js
// Reading current user
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

// On login
localStorage.setItem("currentUser", JSON.stringify(responseData));

// On logout
localStorage.removeItem("currentUser");
```

### Gig Form State

The multi-field "Create Gig" form uses **React's `useReducer`** (`src/reducers/gigReducer.js`) to manage form state in a single, predictable place.

### Server Data

All remote data fetching uses **TanStack React Query**:

```js
// Example: fetch a single gig
const { data, isLoading, error } = useQuery({
  queryKey: ["gig", id],
  queryFn: () => newRequest.get(`/gigs/single/${id}`).then(r => r.data),
});

// Example: create a gig
const mutation = useMutation({
  mutationFn: (gig) => newRequest.post("/gigs", gig),
  onSuccess: () => queryClient.invalidateQueries(["myGigs"]),
});
```

### Axios Instance

`src/utils/newRequest.js` provides a pre-configured Axios instance that automatically injects the JWT bearer token on every request:

```js
import axios from "axios";

const newRequest = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

newRequest.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (user?.token) {
    config.headers["Authorization"] = `Bearer ${user.token}`;
  }
  return config;
});

export default newRequest;
```

---

## Authentication

Skillzo uses **JWT (JSON Web Token)** authentication:

1. **Register** — `POST /auth/register` — user data is sent to the backend, which hashes the password and returns a JWT.
2. **Login** — `POST /auth/login` — credentials are verified; backend returns a `currentUser` object including the token.
3. **Protected requests** — the Axios interceptor reads the token from localStorage and attaches it as `Authorization: Bearer <token>` on every outgoing request.
4. **Logout** — `POST /auth/logout` — clears the `currentUser` key from localStorage and redirects to home.

**Seller vs. Buyer roles** are differentiated by the `isSeller` boolean on the user object:

```js
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (currentUser?.isSeller) {
  // Show seller-only options (Add Gig, My Gigs)
}
```

---

## API Reference

Base URL is set via `VITE_BACKEND_URL`.

### Authentication

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `POST` | `/auth/register` | `{username, email, password, country, isSeller, phone, desc, img}` | Register a new user |
| `POST` | `/auth/login` | `{username, password}` | Login and receive JWT |
| `POST` | `/auth/logout` | — | Logout current user |

### Gigs

| Method | Endpoint | Params / Body | Description |
|---|---|---|---|
| `GET` | `/gigs` | `?search&min&max&sort&cat` | List gigs with optional filters |
| `GET` | `/gigs/single/:id` | — | Get a single gig by ID |
| `POST` | `/gigs` | Gig object | Create a new gig (seller only) |
| `DELETE` | `/gigs/:id` | — | Delete a gig (owner only) |
| `GET` | `/myGigs` | — | Get gigs owned by the current user |

### Users

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users/:id` | Get public profile data for a user |

### Orders

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `GET` | `/orders` | — | List orders for the current user |
| `POST` | `/orders/create-payment-intent/:gigId` | — | Create a Stripe PaymentIntent for a gig |

### Conversations

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `GET` | `/conversations` | — | List all conversations for the current user |
| `GET` | `/conversations/single/:id` | — | Get a single conversation |
| `POST` | `/conversations` | `{to}` | Create a new conversation |
| `PUT` | `/conversations/:id` | — | Mark a conversation as read |

### Messages

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `GET` | `/messages/:conversationId` | — | Get all messages in a conversation |
| `POST` | `/messages` | `{conversationId, desc}` | Send a new message |

### Reviews

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `GET` | `/reviews/:gigId` | — | Get all reviews for a gig |
| `POST` | `/reviews` | `{gigId, star, desc}` | Post a new review |

---

## Payment Integration (Stripe)

Payments are processed via [Stripe Elements](https://stripe.com/docs/stripe-js):

1. When a buyer clicks "Proceed to Checkout" on a gig page, they are navigated to `/pay/:gigId`.
2. The frontend calls `POST /orders/create-payment-intent/:gigId` to create a Stripe `PaymentIntent` on the backend and receive a `clientSecret`.
3. The `CheckoutForm` component uses `@stripe/react-stripe-js` to render the card input and confirm the payment.
4. On success, Stripe redirects to `VITE_FRONTEND_URL/success`.

> **Important:** The Stripe **publishable key** is currently hardcoded in `src/pages/pay/Pay.jsx`. For production, move it to an environment variable:
>
> ```env
> VITE_STRIPE_PUBLIC_KEY=pk_live_...
> ```

---

## Image Uploads (Cloudinary)

Profile pictures and gig images are uploaded **directly from the browser to Cloudinary** using an unsigned upload preset, bypassing the backend:

```js
// src/utils/upload.js
const upload = async (file) => {
  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "gigexx");

  const res = await axios.post(
    "https://api.cloudinary.com/v1_1/jyotiraditya/image/upload",
    data
  );
  return res.data.url;
};

export default upload;
```

The returned URL is stored in the database as part of the user or gig document.

---

## Database Models

The backend uses **MongoDB**. The following schemas are inferred from the frontend API usage:

### User
```js
{
  _id, username, email, password (hashed),
  img,           // Cloudinary URL
  country, phone,
  isSeller,      // true → seller account
  desc,          // seller bio
  languages,     // array of strings
  token,         // JWT
  createdAt
}
```

### Gig
```js
{
  _id, userId,
  title, cat, cover, images,
  desc, shortTitle, shortDesc,
  deliveryDate, revisionNumber,
  features,      // array of strings
  price,
  totalStars, starNumber, sales,
  createdAt
}
```

### Order
```js
{
  _id, gigId,
  img, title, price,
  sellerId, buyerId,
  isCompleted,
  createdAt
}
```

### Conversation
```js
{
  id,            // sellerId + buyerId concatenated
  sellerId, buyerId,
  lastMessage,
  readBySeller, readByBuyer,
  updatedAt
}
```

### Message
```js
{
  _id, conversationId,
  userId,        // sender
  desc,
  createdAt
}
```

### Review
```js
{
  _id, gigId, userId,
  star,          // 1–5
  desc,
  createdAt
}
```

---

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized static bundle in the `/dist` directory.

### Environment Setup for Production

```env
VITE_BACKEND_URL=https://api.your-domain.com
VITE_FRONTEND_URL=https://your-domain.com
```

Set these variables in your hosting platform (Vercel, Netlify, AWS Amplify, etc.) before triggering a production build.

### Recommended Hosting

| Platform | Notes |
|---|---|
| **Vercel** | Zero-config Vite support; add env vars in the project dashboard |
| **Netlify** | Set `Build command: npm run build`, `Publish directory: dist` |
| **AWS S3 + CloudFront** | Upload `/dist` to S3, serve via CloudFront CDN |
| **GitHub Pages** | Use `vite-plugin-gh-pages` and set `base` in `vite.config.js` |

---

## Contributing

1. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes and ensure ESLint passes:
   ```bash
   npx eslint src/
   ```
3. Build to confirm no production errors:
   ```bash
   npm run build
   ```
4. Commit your changes and open a Pull Request against `main`.

---

> **Skillzo** — connecting talent with opportunity.
