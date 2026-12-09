# QuiteRecover Backend Server

The backend server for QuiteRecover, a data recovery app for macOS and Windows.
It handles user accounts, subscriptions and licenses.

Live: [www.quiterecover.com](https://www.quiterecover.com)

## Stack

Node.js (22+), Express 5, MongoDB with Mongoose.

## Run

```bash
npm install
npm run dev     # development, restarts on changes (nodemon)
npm start       # production
```

Settings are read from `.env` (see `.env.example`). MongoDB must be running.

## API

| Method | Path      | Description                              |
| ------ | --------- | ---------------------------------------- |
| GET    | `/health` | Server and database status               |

Errors are JSON: `{ "error": "..." }`.

## Layout

```
server.js        start, MongoDB connection, graceful shutdown
app.js           Express app: CORS, JSON body, logging, routes, errors
config/          environment settings, database connection
routes/          URL paths
controllers/     request handlers
models/          Mongoose models
middleware/      404 and error handling
utils/           logger, AppError
```
