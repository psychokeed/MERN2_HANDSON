const mongoose = require('mongoose');

// Define the Student schema (rules to follow when creating a collections in a db aka [tables])
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true}
}, { timestamps: true });

// Create the Student model based on the schema (reps tables, collections)
const Student = mongoose.model('student', studentSchema);

module.exports = Student;