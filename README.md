# To-Do List Application

A modern, responsive, and beautifully designed To-Do list application built with React, Node.js, Express, and MongoDB.

## 🚀 Features
- **Responsive & Dynamic UI**: Built with React and styled with a sleek dark-mode glassmorphism aesthetic.
- **RESTful API**: Node.js & Express backend structured for fast task operations.
- **MongoDB Integration**: Complete database persistence using local MongoDB.
- **Task Management**: Create, edit, delete, and mark tasks as complete instantly.

## 📂 Project Structure
- **`frontend/`**: The React application (Vite-based).
- **`backend/`**: The Node.js Express API and Mongoose database schemas.

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed.
- [MongoDB Compass](https://www.mongodb.com/products/tools/compass) installed and running locally (`mongodb://127.0.0.1:27017`).

### 1. Start the Backend
Open a terminal, navigate to the `backend` directory, install dependencies, and start the server:
```bash
cd backend
npm install
node server.js
```
*The server will run on `http://localhost:5000` and automatically connect to your local MongoDB database.*

### 2. Start the Frontend
Open a new terminal, navigate to the `frontend` directory, install dependencies, and start the React app:
```bash
cd frontend
npm install
npm run dev
```
*The React app will launch at `http://localhost:5173`.*

Now simply open `http://localhost:5173` in your browser and start managing your tasks!
