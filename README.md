# 📚 Bijles Punt

## 📖 Overview

Quick overview about the app.

## 🛠️ Tech Stack

### Frontend:

- Next.JS (TypeScript)
- SCSS

## Backend:

- Node.js (Express)
- Prisma
- PostgreSQL
- JSON Web Tokens (JWT) for authenticacion and authorization

## Project Structure

```
BijlesPunt/
├── client/
│   ├── public/
│   ├── src/
│   │   ├──app
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── pages/
│   │   │   ├── styles/
│   │   │   └── config.ts
│   ├── .gitignore
│   ├── eslint.config.mjs
│   ├── next.config.ts
│   ├── package-lock.js
│   ├── package.json
│   └── tsconfig.json
│
├── server/
│   ├── src/
│   │    ├── config/
│   │    ├── controllers/
│   │    │   ├── auth/
│   │    ├── middleware/
│   │    ├── routes/
│   │    ├── types/
│   │    ├── app.ts
│   │    └── index.tsx
│   ├── prisma/
│   ├──.gitignore
│   ├── package-lock.json
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 📦 Installation

1. **Clone the repository:**

```bash
git clone https://github.com/yannick-francken/bijlespunt.git
cd bijlespunt
```

2. **Set up the backend:**

```bash
cd server
npm install
```

3. **Set up the frontend:**

```bash
cd ../client
npm install
```

## 🔧 Configuration

### Backend:

Create a `.env` file in the `server` folder with the following variables:

```
DATABASE_URL="postgresql://username:root@localhost:5432/bijlespunt"

JWT_SECRET=your-secret-key
REFRESH_SECRET=your-secret-key
FERNET_SECRET=your-secret-key

PORT=5000
```

### Frontend:

Update the `src/config.ts` with the backend API URL:

```typescript
export const API_URL = "http://localhost:4000/api";
```

## ▶️ Running the Application

### Start the Backend:

```bash
cd backend
npm run serve
```

### Start the Frontend:

```bash
cd frontend
npm run dev
```

Access the app at: `http://localhost:3000`

## 📊 API Endpoints (Backend)

<!-- to continue and update -->

## Auth

| Method | Endpoint        | Description            |
| ------ | --------------- | ---------------------- |
| POST   | /api/auth/login | Authenticate a user 🔒 |

## Students

| Method | Endpoint          | Description               |
| ------ | ----------------- | ------------------------- |
| POST   | /api/students     | Create a new student 🔒   |
| GET    | /api/students     | Get all students 🔒       |
| GET    | /api/students/:id | Get a student by ID 🔒    |
| PUT    | /api/students/:id | Update a student by ID 🔒 |
| DELETE | /api/students/:id | Delete a student by ID 🔒 |

## Coaches

| Method | Endpoint         | Description             |
| ------ | ---------------- | ----------------------- |
| POST   | /api/coaches     | Create a new coach 🔒   |
| GET    | /api/coaches     | Get all coaches 🔒      |
| GET    | /api/coaches/:id | Get a coach by ID 🔒    |
| PUT    | /api/coaches/:id | Update a coach by ID 🔒 |
| DELETE | /api/coaches/:id | Delete a coach by ID 🔒 |

## ✅ Testing

1. Ensure both frontend and backend are running.
2. Use tools like **Postman** or **Thunder Client** to test the API.

## 👥 Contributors

<!-- Add accurate info -->

- **Maria**
- **Vova**
- **Ancuta**

## 📬 Contact

For questions or issues, contact us at <!-- Add contact -->.
