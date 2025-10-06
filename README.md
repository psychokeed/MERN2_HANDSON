# Express App

This is a simple Express.js application with MongoDB integration for managing students.

## Features

- RESTful API for student management (CRUD)
- MongoDB connection using Mongoose
- Environment variable support via `.env`
- Nodemon for development

## Project Structure

```
.env
.gitignore
package.json
README.md
server.js
config/
  db.js
models/
  students.js
routes/
  studentRoutes.js
```

## Setup

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Configure environment variables:**
   - Edit `.env` for your MongoDB URI and port.

3. **Start the server:**
   ```sh
   npm start
   ```
   or
   ```sh
   npm run server
   ```

## API Endpoints

- `GET /students` - Get all students
- `POST /students` - Create a new student
- `PUT /students/:id` - Update a student by ID
- `DELETE /students/:id` - Delete a student by ID

## License

ISC