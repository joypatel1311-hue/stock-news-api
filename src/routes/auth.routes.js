const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller'); // <- adjust path if needed

router.post('/login', authController.login);
router.post('/register', authController.register);
console.log('AUTH ROUTES LOADED');


module.exports = router;
