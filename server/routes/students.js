import express from 'express';
import User from '../models/User.js';
import { protect, staffOnly } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/students
// @desc    Create new student
// @access  Private/Staff
router.post('/', protect, staffOnly, async (req, res) => {
    try {
        const { name, email, rollNumber, course, branch, section, password, photoUrl } = req.body;

        // Check if student exists
        const studentExists = await User.findOne({ $or: [{ email }, { rollNumber }] });
        if (studentExists) {
            return res.status(400).json({ message: 'Student already exists with this email or roll number' });
        }

        // Create student
        const student = await User.create({
            name,
            email,
            rollNumber,
            course,
            branch,
            section,
            password,
            photoUrl,
            role: 'student',
            createdBy: req.user._id,
            admissionYear: new Date().getFullYear()
        });

        res.status(201).json({
            _id: student._id,
            name: student.name,
            email: student.email,
            rollNumber: student.rollNumber,
            course: student.course,
            branch: student.branch,
            section: student.section
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/students
// @desc    Get all students with filters
// @access  Private/Staff
router.get('/', protect, staffOnly, async (req, res) => {
    try {
        const { search, branch, section, rollNumber, course } = req.query;
        
        let query = { role: 'student' };

        // Search by name or roll number
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { rollNumber: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by branch
        if (branch) {
            query.branch = branch;
        }

        // Filter by section
        if (section) {
            query.section = section;
        }

        // Filter by roll number (exact match)
        if (rollNumber) {
            query.rollNumber = rollNumber;
        }

        // Filter by course
        if (course) {
            query.course = course;
        }

        const students = await User.find(query)
            .select('-password')
            .sort({ createdAt: -1 });

        res.json({
            count: students.length,
            students
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/students/:id
// @desc    Get student by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const student = await User.findById(req.params.id).select('-password');
        
        if (!student || student.role !== 'student') {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/students/:id
// @desc    Update student
// @access  Private/Staff
router.put('/:id', protect, staffOnly, async (req, res) => {
    try {
        const student = await User.findById(req.params.id);

        if (!student || student.role !== 'student') {
            return res.status(404).json({ message: 'Student not found' });
        }

        const { name, email, course, branch, section, isActive } = req.body;

        student.name = name || student.name;
        student.email = email || student.email;
        student.course = course || student.course;
        student.branch = branch || student.branch;
        student.section = section || student.section;
        student.isActive = isActive !== undefined ? isActive : student.isActive;

        const updatedStudent = await student.save();

        res.json({
            _id: updatedStudent._id,
            name: updatedStudent.name,
            email: updatedStudent.email,
            rollNumber: updatedStudent.rollNumber,
            course: updatedStudent.course,
            branch: updatedStudent.branch,
            section: updatedStudent.section,
            isActive: updatedStudent.isActive
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/students/:id
// @desc    Delete student
// @access  Private/Staff
router.delete('/:id', protect, staffOnly, async (req, res) => {
    try {
        const student = await User.findById(req.params.id);

        if (!student || student.role !== 'student') {
            return res.status(404).json({ message: 'Student not found' });
        }

        await student.deleteOne();
        res.json({ message: 'Student removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
