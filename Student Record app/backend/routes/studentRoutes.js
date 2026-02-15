const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// POST /api/students - Add new student
router.post('/', async (req, res) => {
  try {
    console.log('📝 Creating new student:', req.body);
    const student = new Student(req.body);
    const savedStudent = await student.save();
    console.log('✅ Student created successfully:', savedStudent._id);
    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: savedStudent,
    });
  } catch (error) {
    console.error('❌ Error creating student:', error.message);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Roll number already exists',
      });
    }
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/students - Get all students
router.get('/', async (req, res) => {
  try {
    console.log('📋 Fetching all students');
    const students = await Student.find().sort({ createdAt: -1 });
    console.log(`✅ Found ${students.length} students`);
    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    console.error('❌ Error fetching students:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message,
    });
  }
});

// GET /api/students/:id - Get single student
router.get('/:id', async (req, res) => {
  try {
    console.log('🔍 Fetching student with ID:', req.params.id);
    const student = await Student.findById(req.params.id);
    if (!student) {
      console.log('❌ Student not found');
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }
    console.log('✅ Student found:', student.name);
    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    console.error('❌ Error fetching student:', error.message);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error fetching student',
      error: error.message,
    });
  }
});

// PUT /api/students/:id - Update student
router.put('/:id', async (req, res) => {
  try {
    console.log('✏️ Updating student with ID:', req.params.id);
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!student) {
      console.log('❌ Student not found for update');
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }
    console.log('✅ Student updated successfully:', student.name);
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student,
    });
  } catch (error) {
    console.error('❌ Error updating student:', error.message);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Roll number already exists',
      });
    }
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID',
      });
    }
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE /api/students/:id - Delete student
router.delete('/:id', async (req, res) => {
  try {
    console.log('🗑️ Deleting student with ID:', req.params.id);
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      console.log('❌ Student not found for deletion');
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }
    console.log('✅ Student deleted successfully:', student.name);
    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: student,
    });
  } catch (error) {
    console.error('❌ Error deleting student:', error.message);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message,
    });
  }
});

module.exports = router;
