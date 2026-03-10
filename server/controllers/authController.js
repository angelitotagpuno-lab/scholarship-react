const db = require('../config/db');

exports.login = (req, res) => {
	const { email, password } = req.body;

	const sql = `
    SELECT user_id AS id, email, role
    FROM user
    WHERE email=? AND password=?

    UNION

    SELECT admin_id AS id, email, role
    FROM admin
    WHERE email=? AND password=?
  `;

	db.query(sql, [email, password, email, password], (err, result) => {
		if (err) return res.status(500).json(err);

		if (result.length === 0) {
			return res.status(401).json({ message: 'Invalid login' });
		}

		res.json(result[0]);
	});
};
