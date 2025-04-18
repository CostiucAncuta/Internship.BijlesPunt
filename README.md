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

3. **Set up Prisma and push the db**

```bash
npx prisma db push
```

4. **Set up the frontend:**

```bash
cd ../client
npm install
```

## 🔧 Configuration

### Backend:

Create a `.env` file in the `server` folder with the following variables:

```bash
DB_USER=your_db_user
DB_HOST=localhost
DB_NAME=your_db_name
DB_PASSWORD=your_db_password
DB_PORT=5432

DATABASE_URL="postgresql://your_db_user:your_db_password@localhost:5432/your_db_name"

JWT_SECRET=your-secret-key
REFRESH_SECRET=your-refresh-secret-key
FERNET_SECRET=your-fernet-secret-key
```

### Frontend:

Update the `src/config.ts` with the backend API URL:

```typescript
export const API_URL = "http://localhost:4000/api";
```

## 👤 Create an Admin User

**Use Prisma Studio (Development only)**:

- Open Prisma Studio with the command `npx prisma studio`.
- Manually create a new user with the email `admin@example.com` and set the role as `ADMIN`.
- Ensure that the password is **hashed** using bcrypt or your preferred hashing method.
  **Hash the password**:

```bash
cd server
code src/controllers/auth/hash.ts - (check the const userPassword)
npx ts-node src/controllers/auth/hash.ts
```

- Save the new record.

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

- _Frontend is running in **localhost:3000**_
- _Backend is running in **localhost:4000**_

2. Use tools like **Postman** or **Thunder Client** to test the API.

## Deployment

### Local

```bash
docker compose -f docker-compose.dev.yml build
docker login
docker tag bijlespunt-server 3dsoftwarelab/bijlespunt-server:latest
docker push 3dsoftwarelab/bijlespunt-server:latest
docker tag bijlespunt-client 3dsoftwarelab/bijlespunt-client:latest
docker push 3dsoftwarelab/bijlespunt-client:latest
scp .env docker-compose.yml root@dev.bijlespunt.be:/
```

### On Droplet

```bash
cd /
docker login -u 3dsoftwarelab
docker compose pull
docker compose down
docker compose up -d
```

When a new Droplet is created, run the following command to create the database:

```bash
docker compose run --rm server npx prisma db push
```

## 👥 Contributors

<!-- Add accurate info -->

- **Maria**
- **Vova**
- **Ancuta**

## License
