# Spotify Web UI Clone

A full-stack Spotify-style web player clone built with React, React Router, Axios, Node.js, Express, JWT authentication, bcrypt password hashing, and MySQL.

## Project Structure

```text
spotify-clone/
  backend/
    config/
      db.js
    controllers/
      authController.js
      libraryController.js
      playlistController.js
      songController.js
    middleware/
      authMiddleware.js
    models/
      libraryModel.js
      playlistModel.js
      songModel.js
      userModel.js
    routes/
      authRoutes.js
      libraryRoutes.js
      playlistRoutes.js
      songRoutes.js
    .env.example
    database.sql
    package.json
    server.js
  frontend/
    src/
      api/
        axios.js
      components/
        AuthLayout.jsx
        AppLayout.jsx
        MusicPlayer.jsx
        PlaylistCard.jsx
        PrivateRoute.jsx
        Sidebar.jsx
        SongRow.jsx
        Topbar.jsx
      context/
        AuthContext.jsx
      pages/
        Home.jsx
        Library.jsx
        Login.jsx
        PlaylistDetails.jsx
        Search.jsx
        Signup.jsx
      App.jsx
      main.jsx
      styles.css
    .env.example
    eslint.config.js
    index.html
    package.json
```

## Database Setup

1. Open MySQL Workbench, phpMyAdmin, or the MySQL CLI.
2. Run the SQL in `backend/database.sql`.

The schema creates:

```sql
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS playlists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS songs (...);
CREATE TABLE IF NOT EXISTS user_library (...);
CREATE TABLE IF NOT EXISTS user_playlists (...);
CREATE TABLE IF NOT EXISTS playlist_songs (...);
```

## Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Update `backend/.env` with your MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=spotify_clone
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

The API runs at `http://localhost:5000`.

Available endpoints:

```text
POST /api/auth/signup
POST /api/auth/login
GET  /api/playlists
GET  /api/songs?search=query
GET  /api/library
POST /api/library/songs
DELETE /api/library/songs/:songId
GET  /api/playlists/mine
POST /api/playlists/mine
GET  /api/playlists/mine/:id
POST /api/playlists/mine/:id/songs
DELETE /api/playlists/mine/:id/songs/:songId
```

All API routes above except signup/login require an `Authorization: Bearer <token>` header.

## Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The React app runs at `http://localhost:5173`.

## How It Works

- Signup creates a user with a bcrypt-hashed password.
- Login validates credentials and returns a JWT.
- The frontend stores the JWT in `localStorage`.
- Protected React routes redirect unauthenticated users to `/login`.
- Axios attaches the JWT to API requests automatically.
- The home page fetches playlists from the protected Express endpoint.
- Search fetches songs from MySQL and filters by title, artist, or album.
- Your Library stores liked songs per user.
- Users can create playlists and add songs from Home or Search.
- Playlist pages show the songs added by that logged-in user.
- Logout clears the saved session and returns the app to the login flow.

## Notes

- No paid APIs are used.
- No real music streaming is implemented.
- The bottom music player is UI-only.
- Playlist images use public remote image URLs seeded in MySQL.
