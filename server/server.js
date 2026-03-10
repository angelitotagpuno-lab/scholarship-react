const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// === MySQL connection ===
const db = mysql.createConnection({
	host: 'localhost',
	user: 'root',
	password: '062805', // replace with your MySQL root password
	database: 'scholarship_system',
});

db.connect((err) => {
	if (err) {
		console.error('DB connection failed:', err);
		return;
	}
	console.log('Connected to MySQL database!');
});

// === Routes ===

// Get approved applicants
app.get('/api/approved-applicants', (req, res) => {
	db.query('SELECT * FROM approved_applicants', (err, results) => {
		if (err) return res.status(500).json({ error: err.message });
		res.json(results);
	});
});

// Add approved applicant
app.post('/api/approved-applicants', (req, res) => {
	const { name, gpa, scholarship_type } = req.body;
	db.query(
		'INSERT INTO approved_applicants (name, gpa, scholarship_type) VALUES (?, ?, ?)',
		[name, gpa, scholarship_type],
		(err, results) => {
			if (err) return res.status(500).json({ error: err.message });
			res.json({ id: results.insertId, name, gpa, scholarship_type });
		},
	);
});

// Delete approved applicant
app.delete('/api/approved-applicants/:id', (req, res) => {
	const { id } = req.params;
	db.query(
		'DELETE FROM approved_applicants WHERE id = ?',
		[id],
		(err, results) => {
			if (err) return res.status(500).json({ error: err.message });
			res.json({ message: 'Applicant deleted' });
		},
	);
});

// Start server
const PORT = 5000;
app.listen(PORT, () =>
	console.log(`Server running on http://localhost:${PORT}`),
);
