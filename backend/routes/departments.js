const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all departments with employee count
router.get('/', async (req, res) => {
    try {
        const [departments] = await db.query(`
            SELECT 
                d.department_id,
                d.department_name,
                d.department_location,
                COUNT(CASE WHEN e.is_active = 1 THEN 1 END) as active_count,
                COUNT(CASE WHEN e.is_active = 1 AND e.is_on_duty = 1 THEN 1 END) as on_duty_count
            FROM departments d
            LEFT JOIN employees e ON d.department_id = e.department_id
            GROUP BY d.department_id
        `);
        res.json(departments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get department by ID
router.get('/:id', async (req, res) => {
    try {
        const [department] = await db.query(
            'SELECT * FROM departments WHERE department_id = ?',
            [req.params.id]
        );
        res.json(department[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Verify department password
router.post('/:id/verify-password', async (req, res) => {
    try {
        const [department] = await db.query(
            'SELECT department_password FROM departments WHERE department_id = ?',
            [req.params.id]
        );
        
        if (department[0].department_password === req.body.password) {
            res.json({ success: true });
        } else {
            res.json({ success: false });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get employees by department
router.get('/:id/employees', async (req, res) => {
    try {
        const isActive = req.query.active !== 'false';
        const [employees] = await db.query(`
            SELECT 
                e.*,
                d.department_name,
                GROUP_CONCAT(DISTINCT r.role_name) as roles
            FROM employees e
            LEFT JOIN departments d ON e.department_id = d.department_id
            LEFT JOIN employee_roles er ON e.unique_id = er.employee_id
            LEFT JOIN roles r ON er.role_id = r.role_id
            WHERE e.department_id = ? AND e.is_active = ?
            GROUP BY e.unique_id
        `, [req.params.id, isActive]);
        res.json(employees);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
