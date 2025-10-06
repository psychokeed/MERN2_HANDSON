const express = require('express');
const router = express.Router();
const Student = require('../models/students');

// Get all students (fetch all)
router.get('/', async (req, res)  => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
});

// create a new student (create)
router.post('/', async (req, res) => {
    const { name, age, email } = req.body;

    try {
        const newStudent = new Student({ name, age, email });
        const savedStudent = await newStudent.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// Update a student by ID (update)
router.put('/:id', async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedStudent);
    } catch (error) {
        res.status(400).json({ message: error.message })
    } 
});

// Delete a student by ID (delete)
router.delete('/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message }) 
    }
});

module.exports = router;