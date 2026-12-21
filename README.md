# Short URL

A full-stack URL shortener application with a React frontend and a Node.js backend. The project includes URL and user-related backend modules, authentication services, and EJS views.

## Features

- Create and manage shortened URLs.
- User signup and login functionality.
- Backend routes and controllers for URL and user operations.
- EJS-based server-rendered views.
- React-based frontend built with Vite.

## Tech Stack

- **Frontend:** React, Vite, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **Views:** EJS
- **Database:** Configure according to the connection settings in `backend/connect.js`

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
│   └── index.js
├── frontend/
│   ├── src/
│   ├── index.html
│   └── vite.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/tahanoor1/Short-URL.git
cd Short-URL
```

### 2. Install dependencies

Install the root dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

### 3. Configure the backend

Check `backend/connect.js` and the backend configuration for the database connection details and any required environment variables. Add your own local configuration before starting the backend. Do not commit passwords, API keys, or other secrets to GitHub.

### 4. Run the application

Check the `scripts` section in each `package.json` for the exact available commands.

For example, if the frontend package has a Vite development script, run it from the `frontend` directory:

```bash
npm run dev
```

Start the backend using the command defined in `backend/package.json`.

## Author

**Taha Noor**

GitHub: [tahanoor1](https://github.com/tahanoor1)
