# RoomSync (Roomate Manager)

This workspace contains a minimal full-stack demo: a React frontend (Vite) and an Express backend (MySQL) for authentication (register/login).

## Structure

- /server — Express + MySQL backend
- /client — Vite + React frontend with the RoomSyncAuth component integrated

## Quick start

1. Create a MySQL database and user (see `/server/db/schema.sql` for the schema).
2. Configure environment variables for the server by copying `/server/.env.example` to `/server/.env` and updating.
3. Install server dependencies and start the server:

   ```bash
   cd server
   npm install
   npm start
   ```

4. Install client dependencies and start the client:

   ```bash
   cd ../client
   npm install
   npm run dev
   ```

Open the client (Vite) URL and test register/login. The client stores the JWT in localStorage after successful auth.

## Notes

- This is a minimal demo scaffolding for local development. For production you should secure secrets, use HTTPS, and manage DB credentials safely.