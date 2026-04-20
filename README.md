# EMS Project Setup

This project consists of:

- **Backend:** NestJS + Prisma  
- **Frontend:** React (Vite)  
- **Database:** MySQL (Docker)

---

## 1. Prerequisites

Make sure you have installed:

- Node.js (>= 18)
- Docker & Docker Compose
- npm or yarn

---

## 2. Clone the Repository

```bash
git clone <your-repo-url>
cd ems-project
```

---

## 3. Project Structure

```
ems-project/
│
├── backend/        # NestJS API
├── frontend/       # React (Vite)
├── docker-compose.yml
└── README.md
```

---

## 4. Setup Environment Variables

### Backend `.env`

Create a `.env` file inside `/backend`:

```env
DATABASE_URL="mysql://root:root@localhost:3306/ems"
JWT_SECRET="supersecret"
PORT=3000
```

---

### Frontend `.env`

Create a `.env` file inside `/frontend`:

```env
VITE_API_URL=http://localhost:3000
```

---

## 5. Run Database (MySQL with Docker)

Create a `docker-compose.yml` in the root:

```yaml
version: '3.8'

services:
  db:
    image: mysql:8
    container_name: ems_db
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: ems
    ports:
      - "3306:3306"
    volumes:
      - db_data:/var/lib/mysql

volumes:
  db_data:
```

### Start Database

```bash
docker-compose up -d
```

### Stop Database

```bash
docker-compose down
```

---

## 6. Backend Setup (NestJS + Prisma)

Navigate to backend:

```bash
cd backend
```

### Install Dependencies

```bash
yarn install
```

---

### Prisma Setup

Generate Prisma client:

```bash
yarn prisma generate
```

Run migrations:

```bash
yarn prisma migrate dev
```

---

### Seed Database (Yarn)

Make sure you have a seed file configured (e.g. `prisma/seed.ts`).

Add this inside `package.json`:

```json
"prisma": {
  "seed": "ts-node prisma/seed.ts"
}
```

Then run:

```bash
yarn prisma db seed
```

---

### Run Backend

```bash
yarn start:dev
```

Backend will run on:

```
http://localhost:3000
```

---

### Run Swagger (API Docs)

```
http://localhost:3000/api
```

---

## 7. Frontend Setup (React + Vite)

Navigate to frontend:

```bash
cd ../frontend
```

### Install Dependencies

```bash
yarn install
```

---

### Run Frontend

```bash
yarn dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 8. Full Project Run (Step-by-Step)

```bash
# 1. Start database
docker-compose up -d

# 2. Run backend
cd backend
yarn install
yarn prisma migrate dev
yarn prisma db seed
yarn start:dev

# 3. Run frontend
cd ../frontend
yarn install
yarn dev
```

---

## 9. Common Scripts

### Backend

```bash
yarn start:dev     # Run in development
yarn build         # Build project
yarn start         # Run production build
```

### Prisma

```bash
yarn prisma studio     # Open DB UI
yarn prisma generate   # Generate client
yarn prisma migrate dev
yarn prisma db seed
```

---

## 10. Troubleshooting

### Database not connecting

- Make sure Docker is running
- Check port `3306` is free
- Verify `DATABASE_URL` is correct

---

### Prisma errors

```bash
yarn prisma generate
yarn prisma migrate reset
```

---

### Seed not working

- Make sure `prisma/seed.ts` exists
- Ensure `ts-node` is installed:

```bash
yarn add -D ts-node typescript
```

---

### Port already in use

Change ports in:

- `.env` (backend)
- `vite.config.ts` (frontend)

---

## 11. Notes

- Default MySQL credentials:
  - User: `root`
  - Password: `root`
  - Database: `ems`
- Make sure backend is running before frontend
- Always run migrations after schema changes
- Run seed after migrations to populate data

---

## Done

Your EMS project should now be fully running locally with seeded data.
