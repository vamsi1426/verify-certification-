import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import Certificate from '../models/Certificate.js';
import User from '../models/User.js';
import { protect, staffOnly } from '../middleware/auth.js';
import { uploadToIPFS, getFromIPFS } from '../utils/ipfs.js';
import { anchorToBlockchain, revokeOnBlockchain } from '../utils/blockchain.js';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: function (req, file, cb) {
        if (file.fieldname === 'certificatePdf') {
            if (file.mimetype === 'application/pdf') {
                cb(null, true);
            } else {
                cb(new Error('Only PDF files are allowed for certificates'));
            }
        } else if (file.fieldname === 'studentPhoto') {
            if (file.mimetype.startsWith('image/')) {
                cb(null, true);
            } else {
                cb(new Error('Only image files are allowed for photos'));
            }
        } else {
            cb(null, true);
        }
    }
});

// @route   POST /api/certificates
// @desc    Issue new certificate
// @access  Private/Staff
router.post('/', protect, staffOnly, upload.fields([
    { name: 'certificatePdf', maxCount: 1 },
    { name: 'studentPhoto', maxCount: 1 }
]), async (req, res) => {
    try {
        const { studentId, rollNumber, course, branch, section, grade, graduationDate, issuerName } = req.body;

        // Validate files
        if (!req.files || !req.files.certificatePdf || !req.files.studentPhoto) {
            return res.status(400).json({ message: 'Both certificate PDF and student photo are required' });
        }

        // Get student
        let student;
        if (studentId) {
            student = await User.findById(studentId);
        } else if (rollNumber) {
            student = await User.findOne({ rollNumber });
        }

        if (!student || student.role !== 'student') {
            return res.status(404).json({ message: `Student not found with ${studentId ? 'ID ' + studentId : 'Roll Number ' + rollNumber}` });
        }

        const pdfFile = req.files.certificatePdf[0];
        const photoFile = req.files.studentPhoto[0];

        // Calculate SHA-256 hash of PDF
        const pdfBuffer = fs.readFileSync(pdfFile.path);
        const pdfHash = crypto.createHash('sha256').update(pdfBuffer).digest('hex');
        console.log('Issuing Certificate with Hash:', pdfHash);

        // Upload to IPFS (with Fallback)
        let ipfsHashPdf = pdfHash; // Default to SHA-256 hash if IPFS fails
        let ipfsHashPhoto = 'QmPlaceholderPhotoHash'; // Photo hash isn't critical for verification

        try {
            // Attempt IPFS upload if configured, otherwise skip
            if (process.env.INFURA_PROJECT_ID) {
                ipfsHashPdf = await uploadToIPFS(pdfFile.path);
                ipfsHashPhoto = await uploadToIPFS(photoFile.path);
            }
        } catch (ipfsError) {
            console.warn('IPFS Upload failed, using SHA-256 hash as fallback:', ipfsError.message);
            ipfsHashPdf = pdfHash; // Ensure we use the file hash
        }

        // Generate Certificate ID
        const certificateId = `CERT-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

        // Create certificate
        const certificate = await Certificate.create({
            certificateId,
            student: student._id,
            studentName: student.name,
            rollNumber: student.rollNumber,
            course: course || student.course,
            branch: branch || student.branch,
            section: section || student.section,
            grade,
            issuerName: issuerName || 'University Administration',
            graduationDate,
            certificatePdfUrl: `/uploads/${pdfFile.filename}`,
            studentPhotoUrl: `/uploads/${photoFile.filename}`,
            pdfHash,
            ipfsHashPdf,
            ipfsHashPhoto,
            issuedBy: req.user._id,
            verificationUrl: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify?id=${certificateId}`
        });

        // Update ID in verification URL (Already done above, but keeping save for safety if needed)
        await certificate.save();

        // Anchor to blockchain (Skip if no contract address)
        if (process.env.CONTRACT_ADDRESS) {
            try {
                const txHash = await anchorToBlockchain(certificate.certificateId, ipfsHashPdf, ipfsHashPhoto);
                certificate.blockchainTxHash = txHash;
                await certificate.save();
            } catch (blockchainError) {
                console.error('Blockchain anchoring failed:', blockchainError);
            }
        }

        res.status(201).json({
            message: 'Certificate issued successfully',
            certificate: {
                certificateId: certificate.certificateId,
                studentName: certificate.studentName,

                rollNumber: certificate.rollNumber,
                ipfsHashPdf: certificate.ipfsHashPdf,
                blockchainTxHash: certificate.blockchainTxHash,
                verificationUrl: certificate.verificationUrl
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/certificates
// @desc    Get all certificates
// @access  Private/Staff
router.get('/', protect, staffOnly, async (req, res) => {
    try {
        const { search, branch, section, isRevoked } = req.query;
        
        let query = {};

        if (search) {
            query.$or = [
                { certificateId: { $regex: search, $options: 'i' } },
                { studentName: { $regex: search, $options: 'i' } },
                { rollNumber: { $regex: search, $options: 'i' } }
            ];
        }

        if (branch) query.branch = branch;
        if (section) query.section = section;
        if (isRevoked !== undefined) query.isRevoked = isRevoked === 'true';

        const certificates = await Certificate.find(query)
            .populate('student', 'name email rollNumber')
            .populate('issuedBy', 'name staffId')
            .sort({ createdAt: -1 });

        res.json({
            count: certificates.length,
            certificates
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/certificates/student/:studentId
// @desc    Get certificates for a specific student
// @access  Private
router.get('/student/:studentId', protect, async (req, res) => {
    try {
        const certificates = await Certificate.find({ 
            student: req.params.studentId,
            isRevoked: false
        }).sort({ createdAt: -1 });

        res.json({
            count: certificates.length,
            certificates
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/certificates/verify/:certificateId
// @desc    Verify certificate (public)
// @access  Public
router.get('/verify/:certificateId', async (req, res) => {
    try {
        const certificate = await Certificate.findOne({ 
            certificateId: req.params.certificateId 
        }).populate('student', 'name rollNumber course branch');

        if (!certificate) {
            return res.status(404).json({ 
                valid: false,
                message: 'Certificate not found' 
            });
        }

        if (certificate.isRevoked) {
            return res.json({
                valid: false,
                revoked: true,
                message: 'Certificate has been revoked',
                revokedAt: certificate.revokedAt,
                revokedReason: certificate.revokedReason
            });
        }

        res.json({
            valid: true,
            certificate: {
                certificateId: certificate.certificateId,
                studentName: certificate.studentName,
                rollNumber: certificate.rollNumber,
                course: certificate.course,
                branch: certificate.branch,
                grade: certificate.grade,
                issuerName: certificate.issuerName,
                issueDate: certificate.issueDate,
                graduationDate: certificate.graduationDate,
                ipfsHashPdf: certificate.ipfsHashPdf,
                ipfsHashPhoto: certificate.ipfsHashPhoto,
                blockchainTxHash: certificate.blockchainTxHash,
                blockchainNetwork: certificate.blockchainNetwork,
                studentPhotoUrl: certificate.studentPhotoUrl,
                certificatePdfUrl: certificate.certificatePdfUrl
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/certificates/revoke/:id
// @desc    Revoke certificate
// @access  Private/Staff
router.post('/revoke/:id', protect, staffOnly, async (req, res) => {
    try {
        const { reason } = req.body;
        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {
            return res.status(404).json({ message: 'Certificate not found' });
        }

        certificate.isRevoked = true;
        certificate.revokedAt = new Date();
        certificate.revokedReason = reason || 'No reason provided';

        await certificate.save();
        
        // Revoke on blockchain if anchored
        if (process.env.CONTRACT_ADDRESS && certificate.blockchainTxHash) {
            try {
                await revokeOnBlockchain(certificate.certificateId);
            } catch (blockchainError) {
                console.error('Blockchain revocation failed:', blockchainError);
                // We don't fail the request here, as DB update is primary for the app
            }
        }

        res.json({ 
            message: 'Certificate revoked successfully',
            certificate 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/certificates/verify-file
// @desc    Verify certificate by file upload
// @access  Public
router.post('/verify-file', upload.single('certificatePdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Calculate hash
        const fileBuffer = fs.readFileSync(req.file.path);
        const pdfHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');
        
        console.log('Verifying File Hash:', pdfHash);

        // Find certificate by hash
        const certificate = await Certificate.findOne({ pdfHash })
            .populate('student', 'name rollNumber course branch');
            
        console.log('Certificate Found:', certificate ? 'YES' : 'NO');

        // Clean up uploaded file
        fs.unlinkSync(req.file.path);

        if (!certificate) {
            return res.status(404).json({ 
                valid: false,
                message: `Certificate not found. File hash: ${pdfHash}` 
            });
        }

        if (certificate.isRevoked) {
            return res.json({
                valid: false,
                revoked: true,
                message: 'Certificate has been revoked',
                revokedAt: certificate.revokedAt,
                revokedReason: certificate.revokedReason
            });
        }

        res.json({
            valid: true,
            certificate: {
                certificateId: certificate.certificateId,
                studentName: certificate.studentName,
                rollNumber: certificate.rollNumber,
                course: certificate.course,
                branch: certificate.branch,
                grade: certificate.grade,
                issuerName: certificate.issuerName,
                issueDate: certificate.issueDate,
                graduationDate: certificate.graduationDate,
                ipfsHashPdf: certificate.ipfsHashPdf,
                ipfsHashPhoto: certificate.ipfsHashPhoto,
                blockchainTxHash: certificate.blockchainTxHash,
                blockchainNetwork: certificate.blockchainNetwork,
                studentPhotoUrl: certificate.studentPhotoUrl,
                certificatePdfUrl: certificate.certificatePdfUrl
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/certificates/:id
// @desc    Delete certificate
// @access  Private/Staff
router.delete('/:id', protect, staffOnly, async (req, res) => {
    try {
        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {
            return res.status(404).json({ message: 'Certificate not found' });
        }

        // Optional: Delete files from filesystem
        // const pdfPath = path.join(__dirname, '..', certificate.certificatePdfUrl);
        // if (fs.existsSync(pdfPath)) fs.unlinkSync(pdfPath);

        await certificate.deleteOne();

        res.json({ message: 'Certificate deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
