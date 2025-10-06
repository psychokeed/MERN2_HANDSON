# Express.js Student Management API

This project is a simple RESTful API built with Express.js and MongoDB for managing student records. It demonstrates the use of Express middleware, routing, MongoDB integration with Mongoose, and environment configuration.

---

## Features

- RESTful API endpoints for CRUD operations on students
- MongoDB database connection using Mongoose ODM
- Environment variable management with dotenv
- JSON request body parsing middleware
- Nodemon for development server auto-reloading

---

## Technologies Used

- Node.js
- Express.js (v5.x)
- MongoDB
- Mongoose
- dotenv
- Nodemon (development)

---

## Project Structure

```
.
├── config/
│   └── db.js               # MongoDB connection setup
├── models/
│   └── students.js         # Mongoose schema and model for Student
├── routes/
│   └── studentRoutes.js    # Express routes for student API endpoints
├── server.js               # Main application entry point
├── .env                    # Environment variables (not committed)
├── package.json            # Project metadata and dependencies
└── README.md               # Project documentation
```

---

## Setup Instructions

1. **Clone the repository**

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory with the following variables:

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

Replace `your_mongodb_connection_string` with your actual MongoDB URI.

4. **Start the server**

For development with auto-reload:

```bash
npm start
```

Or to run normally:

```bash
npm run server
```

The server will start on the port specified in `.env` or default to 3000.

---

## API Endpoints

### Base URL: `http://localhost:<PORT>/students`

| Method | Endpoint          | Description               | Request Body Example                          |
|--------|-------------------|---------------------------|-----------------------------------------------|
| GET    | `/`               | Get all students          | N/A                                           |
| POST   | `/`               | Create a new student      | `{ "name": "John", "age": 20, "email": "john@example.com" }` |
| PUT    | `/:id`            | Update student by ID      | Partial or full student object                |
| DELETE | `/:id`            | Delete student by ID      | N/A                                           |

---

## Code Highlights

- **Express Middleware:** Uses `express.json()` to parse incoming JSON request bodies.
- **Routing:** Routes are modularized in `routes/studentRoutes.js`.
- **Mongoose Model:** `models/students.js` defines the schema with validation and timestamps.
- **Database Connection:** `config/db.js` handles MongoDB connection using Mongoose.
- **Error Handling:** Basic try-catch blocks with appropriate HTTP status codes.

---

## Testing

### Current Testing Status

- Basic manual testing of API endpoints using curl or Postman has been performed.
- Verified CRUD operations for students.

### Remaining Testing Areas

- Edge cases and error scenarios (e.g., invalid IDs, duplicate emails)
- Performance under load
- Security aspects (e.g., input validation, sanitization)

### Testing Options

Please specify your preferred testing level:

- **Critical-path testing:** Test key API endpoints and main flows.
- **Thorough testing:** Full coverage including edge cases and error handling.

---

## License

ISC

---

## Contact

For questions or contributions, please open an issue or submit a pull request.
