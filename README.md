# 🌍 Wanderlust

A full-stack vacation rental platform where users can discover, list, and review unique stays around the world — from cozy beachfront cottages to mountain retreats and arctic domes.

## ✨ Features

- **Browse Listings** — Explore properties across 11 categories: Trending, Rooms, Iconic Cities, Mountains, Castles, Amazing Pools, Camping, Farms, Arctic, Domes, and Boats
- **Create & Manage Listings** — Authenticated users can post new properties with images, location, price, and category tags
- **Reviews** — Leave and read reviews on any listing, tied to verified user accounts
- **User Authentication** — Secure sign-up and login with Passport.js (local strategy)
- **Authorization** — Only the listing owner can edit or delete their property; only the review author can delete their review
- **Image Uploads** — Property images stored and served via Cloudinary
- **Flash Notifications** — Success and error messages on all key interactions
- **Session Persistence** — Sessions stored in MongoDB via `connect-mongo`

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Templating | EJS, ejs-mate |
| Authentication | Passport.js, passport-local-mongoose |
| File Uploads | Multer, Cloudinary |
| Validation | Joi |
| Sessions | express-session, connect-mongo |
| Styling | Custom CSS (public/) |

## 📁 Project Structure

```
majorProject/
├── app.js                  # Entry point, middleware setup, route mounting
├── cloudConfig.js          # Cloudinary & Multer storage config
├── middleware.js           # isLoggedIn, isOwner, saveRedirectUrl
├── schema.js               # Joi validation schemas
├── controllers/
│   ├── listings.js         # CRUD logic for listings
│   ├── review.js           # Create/delete reviews
│   └── user.js             # Signup, login, logout
├── models/
│   ├── listing.js          # Listing schema (title, description, image, price, location, category, reviews, owner)
│   ├── review.js           # Review schema (body, rating, author)
│   └── user.js             # User schema + passport-local-mongoose plugin
├── routes/
│   ├── listing.js          # /listings routes (RESTful)
│   ├── review.js           # /listings/:id/reviews routes
│   └── user.js             # /signup, /login, /logout routes
├── views/
│   ├── listings/           # index, show, new, edit templates
│   ├── users/              # signup, login templates
│   ├── includes/           # navbar, flash message partials
│   └── layouts/            # boilerplate EJS layout
├── public/                 # Static assets (CSS, JS, images)
├── utils/
│   ├── wrapAsync.js        # Async error handler wrapper
│   └── ExpressError.js     # Custom error class
└── init/
    ├── data.js             # Seed data (50 sample listings)
    └── index.js            # DB seeding script
```

## 🚀 Getting Started

### Prerequisites

- Node.js v22+
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account

## 📌 API Routes

### Listings
| Method | Route | Description |
|---|---|---|
| GET | `/listings` | View all listings |
| GET | `/listings/new` | New listing form (auth required) |
| POST | `/listings` | Create a listing (auth required) |
| GET | `/listings/:id` | View a single listing |
| GET | `/listings/:id/edit` | Edit form (owner only) |
| PUT | `/listings/:id` | Update a listing (owner only) |
| DELETE | `/listings/:id` | Delete a listing (owner only) |

### Reviews
| Method | Route | Description |
|---|---|---|
| POST | `/listings/:id/reviews` | Add a review (auth required) |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review (author only) |

### Users
| Method | Route | Description |
|---|---|---|
| GET | `/signup` | Signup form |
| POST | `/signup` | Register a new user |
| GET | `/login` | Login form |
| POST | `/login` | Authenticate user |
| GET | `/logout` | Log out current user |

## 🙌 Acknowledgements
- Built as a major project for full-stack web development learning
