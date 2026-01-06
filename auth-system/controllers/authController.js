const bcrypt = require('bcryptjs');
const db = require('../config/db');

// Register User
exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    // Validation for empty inputs
    if (!username || !email || !password) {
        return res.render('signup', { error: 'All fields are required.' });
    }

    try {
        const hashedPwd = await bcrypt.hash(password, 10);

        db.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPwd], (err) => {
                if (err) {
                    // Check if error is due to duplicate email
                    const msg = (err.code === 'ER_DUP_ENTRY') ? 'Email already registered.' : 'Registration failed. Try again.';
                    return res.render('signup', { error: msg });
                }
                res.redirect('/login');
            });
    } catch (e) {
        res.render('signup', { error: 'Server error. Please try later.' });
    }
};

// Login User
exports.login = (req, res) => {
    const { email, password } = req.body;
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) throw err;
        if (results.length > 0) {
            const user = results[0];
            const isMatch = await bcrypt.compare(password, user.password);
            if (isMatch) {
                if (user.status === 0) return res.send("Account disabled by admin.");
                req.session.user = user;
                return user.role === 'Admin' ? res.redirect('/admin') : res.redirect('/dashboard');
            }
        }
        res.send("Invalid email or password.");
    });
};