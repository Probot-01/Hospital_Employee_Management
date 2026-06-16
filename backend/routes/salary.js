const express = require('express');
const router = express.Router();
const db = require('../config/database');



// Get salary by employee ID
router.get('/:employeeId', async (req, res) => {
    try {
        const [salary] = await db.query(
            'SELECT * FROM salary WHERE employee_id = ?',
            [req.params.employeeId]
        );
        res.json(salary[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update salary
router.put('/:employeeId', async (req, res) => {
    try {
        const { base_salary, bonus, pay_grade } = req.body;
        
        const [existing] = await db.query(
            'SELECT * FROM salary WHERE employee_id = ?',
            [req.params.employeeId]
        );

        if (existing.length === 0) {
            await db.query(`
                INSERT INTO salary (employee_id, base_salary, bonus, pay_grade)
                VALUES (?, ?, ?, ?)
            `, [req.params.employeeId, base_salary, bonus, pay_grade]);
        } else {
            await db.query(`
                UPDATE salary 
                SET base_salary = ?, bonus = ?, pay_grade = ?
                WHERE employee_id = ?
            `, [base_salary, bonus, pay_grade, req.params.employeeId]);
        }

        res.json({ message: 'Salary updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
