const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const {login , register,getAll} = require('../controllers/auth');

router.route('/login').post(login).get(getAll);
router.route('/register').post(register)
module.exports = router;
