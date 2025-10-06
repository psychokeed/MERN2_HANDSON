const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

dotenv.config();

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB
connectDB();

// Define routes
app.use('/students', studentRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('API is running...');
});

//start the server
const PORT = process.env.PORT || 30000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});