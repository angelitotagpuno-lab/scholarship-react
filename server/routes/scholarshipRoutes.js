const express = require('express');
const router = express.Router();
const scholarship = require('../controllers/scholarshipController');

router.get('/', scholarship.getScholarships);

module.exports = router;
