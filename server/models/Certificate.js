import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
    certificateId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    studentName: {
        type: String,
        required: true
    },
    rollNumber: {
        type: String,
        required: true,
        index: true
    },
    course: {
        type: String,
        required: true
    },
    branch: {
        type: String,
        required: true
    },
    section: String,
    grade: String,
    issuerName: {
        type: String,
        default: 'University Administration'
    },
    issueDate: {
        type: Date,
        default: Date.now
    },
    graduationDate: Date,
    
    // File storage
    certificatePdfUrl: {
        type: String,
        required: true
    },
    studentPhotoUrl: {
        type: String,
        required: true
    },
    
    // IPFS hashes
    ipfsHashPdf: {
        type: String,
        required: true
    },
    ipfsHashPhoto: {
        type: String,
        required: true
    },
    
    // File Hash for verification
    pdfHash: {
        type: String,
        required: true,
        index: true
    },
    
    // Blockchain data
    blockchainTxHash: String,
    blockchainNetwork: {
        type: String,
        default: 'polygon-amoy'
    },
    merkleRoot: String,
    
    // Status
    isRevoked: {
        type: Boolean,
        default: false
    },
    revokedAt: Date,
    revokedReason: String,
    
    // Metadata
    issuedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    qrCodeUrl: String,
    verificationUrl: String
}, {
    timestamps: true
});

// Generate certificate ID
certificateSchema.pre('save', async function(next) {
    if (!this.certificateId) {
        const prefix = 'CERT';
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 8).toUpperCase();
        this.certificateId = `${prefix}-${timestamp}-${random}`;
    }
    next();
});

// Indexes for faster queries
certificateSchema.index({ studentName: 'text', rollNumber: 'text' });
certificateSchema.index({ isRevoked: 1, createdAt: -1 });

export default mongoose.model('Certificate', certificateSchema);
