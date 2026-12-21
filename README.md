# Short URL

A full-stack URL shortener built with React and Vite on the frontend, and Node.js, Express, and MongoDB on the backend. Users can create shortened URLs and access them through short links.

## Features

- User signup and login.
- Create shortened URLs.
- Redirect short links to their original URLs.
- Track visits through URL visit history.
- Server-rendered EJS pages for the backend views.
- React frontend powered by Vite.

## Tech Stack

- **Frontend:** React 19, React DOM, Vite
- **Backend:** Node.js, Express 5
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens (JWT), cookie-parser
- **Views:** EJS

## Project Structure

```text
Short-URL/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── service/
│   ├── views/
│   ├── clearDB.js
│   ├── connect.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json
├── package-lock.json
└── .gitignore
```

## Requirements

- Node.js and npm
- MongoDB running locally

## Installation

Clone the repository:

```bash
git clone https://github.com/tahanoor1/Short-URL.git
cd Short-URL
```

Install dependencies for the root workspace, backend, and frontend:

```bash
npm install
```

The root `package.json` defines `backend` and `frontend` as npm workspaces, so a root install installs dependencies for both workspaces.

## Database Configuration

The backend currently connects to this local MongoDB database directly in `backend/index.js`:

```text
mongodb://localhost:27017/short-url
```

Make sure MongoDB is running locally. The application uses the database named `short-url`. There is no environment-variable-based database URL configured in the current code.

## Run the Application

Open a terminal in the project root and start the frontend:

```bash
npm run dev
```

In a second terminal, from the project root, start the backend:

```bash
npm start
```

The frontend uses Vite's development server. The backend listens on port **8001**.

## Available Root Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the frontend Vite development server |
| `npm start` | Starts the backend using Nodemon |

## Security Note

Do not commit database credentials, JWT secrets, or other private configuration values if you add them in the future.

## Author

**Taha Noor**

GitHub: [tahanoor1](https://github.com/tahanoor1)
