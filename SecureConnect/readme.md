# Secure Connect – Secure Connect and Communication Platform

## Project Overview
Secure Connect is a secure communication platform developed using Node.js, Express.js, MongoDB, JWT authentication, and Socket.IO.

The project provides secure user authentication, protected Notes API operations, role-based access control, and real-time communication between connected users.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Socket.IO
- dotenv

## Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Token verification through authentication middleware.

### 2. Protected Routes
- Access restricted to authenticated users.
- Unauthorized requests are rejected.
- JWT middleware verifies user identity.

### 3. Notes Management API
- Create notes.
- Retrieve all notes and individual notes.
- Update existing notes.
- Delete notes.
- Secure access using JWT authentication.

### 4. Role-Based Access Control (RBAC)
- Supports user and admin roles.
- Admin-only routes.
- Restricts access based on user roles.

### 5. Real-Time Communication
- Implemented using Socket.IO.
- Users can join chat rooms.
- Messages are broadcast to connected users.
- Connection and disconnection events are handled.

### 6. Event-Driven Programming
- Uses Node.js EventEmitter.
- Handles user registration events.
- Handles note creation events.

## Project Structure

```text
SecureConnect/
│
├── config/
│   ├── db.js
│   └── socket.js
│
├── controllers/
│   ├── authController.js
│   └── noteController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   ├── noteRoutes.js
│   └── protectedRoutes.js
│
├── .env
├── .gitignore
├── eventEmitter.js
├── package.json
├── server.js
└── test-client.js
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/shreyaverma65/WebDev-3.git
```

2. Navigate to the project folder:

```bash
cd WebDev-3/SecureConnect
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the SecureConnect folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server:

```bash
node server.js
```

The server will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Login a user |
| GET | `/api/profile` | Access protected profile |
| GET | `/api/admin` | Admin-only access |
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Retrieve all notes |
| GET | `/api/notes/:id` | Retrieve a specific note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

**Note:** Protected endpoints require a valid JWT in the Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Testing
The APIs can be tested using Postman. Real-time communication can be tested using the provided `test-client.js` file and multiple connected clients.

## Learning Outcomes
- Understanding authentication and authorization.
- Implementing secure REST APIs.
- Working with JWT and password hashing.
- Understanding middleware and protected routes.
- Implementing role-based access control.
- Building real-time applications using Socket.IO.
- Understanding event-driven programming using EventEmitter.

## Author
**Shreya Verma**

B.Tech – Computer Science and Engineering (AI & ML)

**Project:** Web Development III – Lab Assignment 4

