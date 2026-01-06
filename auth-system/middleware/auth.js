exports.isLoggedIn = (req, res, next) => {
    if (req.session.user) return next();
    res.redirect('/login');
};

exports.isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'Admin') return next();
    res.status(403).send("Access Denied: You do not have Admin privileges.");
};