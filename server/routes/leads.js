const express = require('express');
const router = express.Router();

// In-memory array to store leads for testing
let mockLeads = [];
let nextId = 1;

// @route   POST /api/leads
// @desc    Capture a new lead from the public form
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, source } = req.body;

        const newLead = {
            _id: nextId.toString(),
            name,
            email,
            phone,
            source: source || 'Web',
            status: 'New',
            notes: [],
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        mockLeads.push(newLead);
        nextId++;

        res.status(201).json({ success: true, data: newLead });
    } catch (error) {
        console.error('Error saving lead:', error);
        res.status(400).json({ success: false, error: 'Failed to save lead' });
    }
});

// @route   GET /api/leads
// @desc    Fetch all leads
// @access  Public (For Testing)
router.get('/', async (req, res) => {
    try {
        let result = [...mockLeads];

        // Optional filtering by status via query params, e.g., ?status=New
        if (req.query.status) {
            result = result.filter(l => l.status === req.query.status);
        }

        // Sort by newest first
        result.sort((a, b) => b.createdAt - a.createdAt);

        res.status(200).json({ success: true, count: result.length, data: result });
    } catch (error) {
        console.error('Error fetching leads:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// @route   PATCH /api/leads/:id
// @desc    Update lead status or append notes
// @access  Public (For Testing)
router.patch('/:id', async (req, res) => {
    try {
        const { status, noteText } = req.body;

        // Find lead by ID in array
        const leadIndex = mockLeads.findIndex(l => l._id === req.params.id);

        if (leadIndex === -1) {
            return res.status(404).json({ success: false, error: 'Lead not found' });
        }

        const lead = mockLeads[leadIndex];

        // Update status if provided
        if (status) {
            lead.status = status;
        }

        // Append note if provided
        if (noteText) {
            const addedBy = 'Admin (Testing)';
            lead.notes.push({ text: noteText, addedBy, createdAt: new Date() });
        }

        lead.updatedAt = new Date();

        res.status(200).json({ success: true, data: lead });
    } catch (error) {
        console.error('Error updating lead:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

module.exports = router;
