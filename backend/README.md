# Portfolio Backend - Setup Instructions

## Prerequisites
- Node.js (v16+)
- PostgreSQL installed and running locally

## Database Setup
1. Open your PostgreSQL terminal (psql) or a tool like pgAdmin.
2. Create the project database:
   ```sql
   CREATE DATABASE portfolio_db;
   ```
3. Connect to the database and create the `users` table:
   ```sql
   CREATE TABLE users (
     id SERIAL PRIMARY KEY,
     username VARCHAR(50) UNIQUE NOT NULL,
     email VARCHAR(100) UNIQUE NOT NULL,
     password_hash VARCHAR(255) NOT NULL,
     role VARCHAR(20) DEFAULT 'user',
     is_active BOOLEAN DEFAULT true,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     last_login TIMESTAMP
   );
   ```

## Installation
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies (already done if I ran the commands for you):
   ```bash
   npm install
   ```
3. Update the `.env` file with your PostgreSQL credentials:
   ```env
   DATABASE_URL=postgresql://your_postgres_user:your_password@localhost:5432/portfolio_db
   ```

## Running the Server
```bash
node src/index.js
```
The server will start on http://localhost:5000.

## Integration
The frontend is already configured to point to `http://localhost:5000` via `VITE_API_URL` or default.
Check `src/services/api.ts` for the configuration.
