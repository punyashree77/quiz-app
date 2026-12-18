# MERN Quiz App

A full-stack quiz application built with MongoDB, Express, React (Vite) and Node.js.
Users can register, log in, attempt timed quizzes, view their results, and compete
on a global leaderboard. Admins can create quizzes, add questions, and view analytics.

## Features

- JWT-based authentication with separate user and admin roles
- Timed quiz attempts with progress tracking and auto-submit
- Score calculation and result history per user
- Global leaderboard ranked by score
- Admin dashboard to create, edit, and delete quizzes and questions
- Responsive, animated UI built with React, Framer Motion and custom CSS

## Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | React 18, Vite, React Router, Axios, Framer Motion, React Icons |
| Backend    | Node.js, Express                     |
| Database   | MongoDB (Mongoose ODM)               |
| Auth       | JSON Web Tokens (JWT), bcrypt        |

## Project Structure

```
Quiz-App/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/      # Route logic (auth, quiz, question, result, admin)
│   ├── middleware/        # JWT auth & admin-guard middleware
│   ├── models/            # Mongoose schemas (User, Quiz, Question, Result)
│   ├── routes/            # Express route definitions
│   └── server.js
└── frontend/
    ├── src/
    │   ├── Components/    # Reusable UI components (Navbar, Cards, Quiz UI, etc.)
    │   ├── Pages/           # Route-level pages
    │   ├── services/        # Axios API client
    │   └── styles/           # Modular CSS (variables, buttons, cards, forms, etc.)
    └── index.html
```

## Getting Started

### Prerequisites
- Node.js v18+ and npm
- A MongoDB connection string (local MongoDB or a free MongoDB Atlas cluster)

### 1. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (or edit the existing one) with:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

The API will run at `http://localhost:5000`.

### 2. Frontend setup

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The terminal will print two URLs:

```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.x.x:5173/
```

- Use the **Local** URL on the same computer running the servers.
- Use the **Network** URL to open the app on a phone or another device.

### Opening the app on your phone

1. Make sure your phone and computer are connected to the **same Wi-Fi network**.
2. Run the frontend as shown above and note the `Network` address printed
   in the terminal (e.g. `http://192.168.1.42:5173`).
3. Open that address in your phone's browser. The app automatically talks
   to the backend using the same network address, so no code changes are
   needed.
4. If the page doesn't load, check that your computer's firewall isn't
   blocking incoming connections on ports `5173` and `5000`.

### 3. Creating an admin account

Register a normal account from the app, then manually set that user's `role`
field to `"admin"` in the `users` collection (via MongoDB Compass or Atlas)
to unlock the admin dashboard.

## API Overview

| Method | Endpoint                          | Description                  |
|--------|------------------------------------|-------------------------------|
| POST   | `/api/auth/register`               | Register a new user           |
| POST   | `/api/auth/login`                  | Log in and receive a JWT      |
| GET    | `/api/auth/profile`                | Get logged-in user's profile  |
| GET    | `/api/quizzes`                     | List all quizzes              |
| POST   | `/api/quizzes`                     | Create a quiz (admin)         |
| GET    | `/api/quizzes/:id`                 | Get a single quiz             |
| PUT    | `/api/quizzes/:id`                 | Update a quiz (admin)         |
| DELETE | `/api/quizzes/:id`                 | Delete a quiz (admin)         |
| POST   | `/api/questions`                   | Add a question (admin)        |
| GET    | `/api/questions/quiz/:quizId`      | Get questions for a quiz      |
| PUT    | `/api/questions/:id`               | Update a question (admin)     |
| DELETE | `/api/questions/:id`               | Delete a question (admin)     |
| POST   | `/api/results`                     | Save a quiz result            |
| GET    | `/api/results/leaderboard`         | Get the leaderboard           |
| GET    | `/api/results/user/:name`          | Get a user's result history   |

## Notes

- The `.env` file included in this project contains development credentials
  for demo purposes; use your own MongoDB URI and JWT secret for any real
  deployment.
"# quiz-app" 
