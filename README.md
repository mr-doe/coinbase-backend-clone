# Coinbase Clone — Backend API

Node.js + Express + MongoDB backend for the Coinbase Clone assessment.

## Setup

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root (copy from `.env.example`):
   ```
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secret_key
   CLIENT_URL=http://localhost:3000
   ```

3. Run locally:
   ```bash
   npm run dev
   ```

---

## API Reference

### Auth

| Method | Endpoint     | Description               | Auth Required |
|--------|-------------|---------------------------|---------------|
| POST   | /register   | Create a new account      | No            |
| POST   | /login      | Login and receive JWT     | No            |
| POST   | /logout     | Clear JWT cookie          | No            |
| GET    | /profile    | Get logged-in user info   | ✅ Yes         |

**POST /register** body:
```json
{ "name": "John", "email": "john@example.com", "password": "123456" }
```

**POST /login** body:
```json
{ "email": "john@example.com", "password": "123456" }
```

---

### Crypto

| Method | Endpoint        | Description                            | Auth Required |
|--------|----------------|----------------------------------------|---------------|
| GET    | /crypto         | All cryptocurrencies                   | No            |
| GET    | /crypto/gainers | Top gainers (sorted by 24h change ↓)  | No            |
| GET    | /crypto/new     | New listings (sorted by createdAt ↓)  | No            |
| POST   | /crypto         | Add a new cryptocurrency               | No            |

**POST /crypto** body:
```json
{
  "name": "Bitcoin",
  "symbol": "BTC",
  "price": 62000,
  "image": "https://example.com/btc.png",
  "change24h": 2.5
}
```

---

## Project Structure

```
/models         → Mongoose schemas (User, Crypto)
/controllers    → Business logic (authController, cryptoController, userController)
/routes         → Express route definitions (auth.js, crypto.js)
/middleware     → JWT verification (verifyToken.js)
server.js       → App entry point
```

## Deployment (Render)

1. Push to GitHub Classroom
2. Create a new **Web Service** on Render
3. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV=production`
4. Set start command to `npm start`
