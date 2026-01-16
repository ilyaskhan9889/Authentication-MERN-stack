Authentication-MERN-Stack

Authentication-MERN-Stack is a full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js) that implements secure user authentication and session management. The system supports user registration, login, protected routes, and can be extended with additional security features like JWT validation, role-based access, and refresh tokens.

Table of Contents

About the Project

Features

Tech Stack

Getting Started

Prerequisites

Installation

Environment Variables

Running Locally

Project Structure

Usage

API Endpoints

Contributing

License

1. About the Project

This repository demonstrates how to build authentication into a modern web application using the MERN stack. Users can register and log in, and the application protects certain routes so that only authenticated users may access them.

2. Features

User registration with secure password handling

User login with JSON Web Token (JWT) authentication

Protected routes accessible only to authenticated users

Frontend routing and session persistence

Environment configuration for secure keys

3. Tech Stack
Layer	Technology
Frontend	React
Backend	Express, Node.js
Database	MongoDB
Auth	JWT (JSON Web Tokens)
HTTP Client	Axios
Environment	dotenv
4. Getting Started
Prerequisites

Ensure you have the following installed on your machine:

Node.js (v14+)

npm or yarn

MongoDB (local or Atlas)

Installation

Clone the repository

git clone https://github.com/ilyaskhan9889/Authentication-MERN-stack.git
cd Authentication-MERN-stack


Install backend dependencies

cd backend
npm install


Install frontend dependencies

Change into the frontend directory (if your structure includes one):

cd ../frontend
npm install

Environment Variables

Create a .env file in the backend directory with the following:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret


Replace values with your actual credentials.

Running Locally

Start the backend server:

cd backend
npm run dev


Start the frontend app:

cd frontend
npm start


Open your browser at http://localhost:3000 to view the app.

5. Project Structure
Authentication-MERN-stack/
├── backend/              # Node/Express API
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
├── frontend/             # React app
│   ├── src/
│   ├── public/
│   ├── package.json
├── .gitignore
├── package.json
├── README.md

6. Usage

Register a new user via the registration UI.

Login with valid credentials to receive an authentication token.

Navigate to protected routes once authenticated.

Token is stored locally (e.g., localStorage) and used to authenticate API requests.

7. API Endpoints
Auth Routes
Method	Endpoint	Description
POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login and receive JWT token
GET	/api/auth/user	Get authenticated user info

(Update the endpoint paths as implemented in your code.)

8. Contributing

Contributions are welcome! To contribute:

Fork the repository.

Create a new branch: git checkout -b feature-name

Commit your changes: git commit -m "Add some feature"

Push to the branch: git push origin feature-name

Open a Pull Request.

9. License

This project is open source and available under the MIT License.
