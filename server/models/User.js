import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    role: {
        type: String,
        enum: ['staff', 'student'],
        required: true
    },
    // Student-specific fields
    rollNumber: {
        type: String,
        sparse: true,
        unique: true
    },
    course: String,
    branch: String,
    section: String,
    admissionYear: Number,
    photoUrl: String,
    
    // Staff-specific fields
    staffId: {
        type: String,
        sparse: true,
        unique: true
    },
    department: String,
    walletAddress: {
        type: String,
        sparse: true,
        unique: true
    },
    
    isActive: {
        type: Boolean,
        default: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);
