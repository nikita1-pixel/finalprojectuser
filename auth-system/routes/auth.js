const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { isLoggedIn, isAdmin } = require('../middleware/auth');
const db = require('../config/db');

// Auth Routes
router.get('/login', (req, res) => res.render('login'));
router.get('/signup', (req, res) => res.render('signup'));
router.post('/signup', authController.register);
router.post('/login', authController.login);
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

// User Dashboard
router.get('/dashboard', isLoggedIn, (req, res) => {
    res.render('dashboard', { user: req.session.user });
});

// Admin Panel
router.get('/admin', isAdmin, (req, res) => {
    db.query('SELECT * FROM users', (err, users) => {
        res.render('admin_panel', { users });
    });
});

module.exports = router;