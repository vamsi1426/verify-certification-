import express from 'express';
import Certificate from '../models/Certificate.js';

const router = express.Router();

// Get Certificate by ID
router.get('/:id', async (req, res) => {
    try {
        const cert = await Certificate.findOne({ certificateId: req.params.id });
        if (!cert) return res.status(404).json({ message: 'Certificate not found' });
        res.json(cert);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Issue Certificate (Mock for now)
router.post('/issue', async (req, res) => {
    try {
        const newCert = new Certificate(req.body);
        await newCert.save();
        res.status(201).json(newCert);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
