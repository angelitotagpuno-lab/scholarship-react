const db = require('../config/db');

exports.getScholarships = (req, res) => {
	const sql = "SELECT * FROM scholarship WHERE status='Open'";

	db.query(sql, (err, result) => {
		if (err) return res.status(500).json(err);
		res.json(result);
	});
};
