# Twinn Backend

Backend service for **Twinn** – Your AI Twin platform.

This backend handles:

- X (Twitter) OAuth 2.0 Authentication
- User Connection Management
- OAuth Token Storage
- PostgreSQL Database
- REST APIs
- Session Management

---

# Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Google Cloud SQL
- X OAuth 2.0
- dotenv
- express-session
- cors
- axios

---

# Project Structure

```
twin-backend/
│
├── routes/
│   ├── auth.js
│   ├── twitter.js
│   └── connections.js
│
├── services/
│   └── twitterService.js
│
├── utils/
│   └── pkce.js
│
├── sql/
│   └── twitter.sql
│
├── db.js
├── server.js
├── package.json
├── .env
└── README.md
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/twin-backend.git

cd twin-backend
```

Install dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file.

```env
PORT=5000

FRONTEND_URL=https://www.twinn.live

SESSION_SECRET=your_session_secret

DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/socialconnect

TWITTER_CLIENT_ID=xxxxxxxxxxxxxxxx

TWITTER_CLIENT_SECRET=xxxxxxxxxxxxxxxx

TWITTER_REDIRECT_URI=https://www.twinn.live/auth/callback/twitter
```

---

# Database

Create PostgreSQL tables.

```sql
users

connections

oauth_tokens
```

Run

```sql
twitter.sql
```

inside Cloud SQL Studio.

---

# Running Locally

Development

```bash
npm install

npm run dev
```

Production

```bash
npm start
```

Server

```
http://localhost:5000
```

---

# API Endpoints

## Home

```
GET /
```

Returns

```json
{
    "message":"Twin Backend Running"
}
```

---

## X Login

```
GET /auth/twitter
```

Redirects user to X OAuth.

---

## OAuth Callback

```
GET /auth/callback/twitter
```

Receives authorization code.

Exchanges for access token.

Stores tokens.

---

## Connection Status

```
GET /connections
```

Returns connected platforms.

---

# OAuth Flow

```
Frontend

↓

GET /auth/twitter

↓

X Login

↓

Authorization Code

↓

Backend Callback

↓

Access Token

↓

Refresh Token

↓

Cloud SQL

↓

Connected
```

---

# Deployment

Supports

- Google Cloud Run
- Compute Engine
- App Engine
- Docker
- Railway
- Render
- VPS

---

# License

MIT License
