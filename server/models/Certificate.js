import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
    certificateId: { type: String, required: true, unique: true },
    studentName: { type: String, required: true },
    course: { type: String, required: true },
    branch: { type: String, required: true },
    issuerName: { type: String, required: true },
    issueDate: { type: Date, default: Date.now },
    ipfsHash: { type: String, required: true },
    txHash: { type: String }, // Blockchain transaction hash
    isValid: { type: Boolean, default: true },
});

export default mongoose.model('Certificate', certificateSchema);
