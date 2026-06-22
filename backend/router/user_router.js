const express = require('express');
const { register } = require('../controller/user_controller');

const router = express.Router();

router.post('/register', register);

module.exports = router;

