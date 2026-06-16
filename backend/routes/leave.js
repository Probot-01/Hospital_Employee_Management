const express = require('express');
const router = express.Router();
const db = require('../config/database');



// Get all leave records
router.get('/', async (req, res) => {
    try {
        const [leaves] = await db.query('SELECT * FROM leave_records ORDER BY start_date DESC');
        res.json(leaves);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Get leave records by employee
router.get('/employee/:id', async (req, res) => {
    try {
        const [leaves] = await db.query(
            'SELECT * FROM leave_records WHERE employee_id = ? ORDER BY start_date DESC',
            [req.params.id]
        );
        res.json(leaves);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Add leave record
router.post('/', async (req, res) => {
    try {
        const { employee_id, leave_type, duration, start_date, end_date, status } = req.body;
        
        await db.query(`
            INSERT INTO leave_records (employee_id, leave_type, duration, start_date, end_date, status)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [employee_id, leave_type, duration, start_date, end_date, status || 'Pending']);

        res.json({ message: 'Leave record added successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update leave record
router.put('/:id', async (req, res) => {
    try {
        const { leave_type, duration, start_date, end_date, status } = req.body;
        
        await db.query(`
            UPDATE leave_records 
            SET leave_type = ?, duration = ?, start_date = ?, end_date = ?, status = ?
            WHERE leave_id = ?
        `, [leave_type, duration, start_date, end_date, status, req.params.id]);

        res.json({ message: 'Leave record updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all roles (for dropdown)
router.get('/roles', async (req, res) => {
    try {
        const [roles] = await db.query('SELECT * FROM roles');
        res.json(roles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all shifts (for dropdown)
router.get('/shifts', async (req, res) => {
    try {
        const [shifts] = await db.query('SELECT * FROM shifts');
        res.json(shifts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
