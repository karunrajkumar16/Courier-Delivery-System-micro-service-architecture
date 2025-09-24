const jwt = require('jsonwebtoken');

function extractToken(req) {
	const header = req.headers.authorization || '';
	if (header.startsWith('Bearer ')) return header.slice(7);
	return null;
}

function verifyToken(token) {
	const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
	return jwt.verify(token, secret);
}

function authMiddleware(req, res, next) {
	const token = extractToken(req);
	if (!token) return res.status(401).json({ error: 'Unauthorized' });
	try {
		const payload = verifyToken(token);
		req.user = payload;
		next();
	} catch (err) {
		return res.status(401).json({ error: 'Invalid token' });
	}
}

function optionalAuth(req, _res, next) {
	const token = extractToken(req);
	if (!token) return next();
	try {
		req.user = verifyToken(token);
	} catch (_) {
		// ignore invalid token for optional
	}
	next();
}

module.exports = { authMiddleware, optionalAuth };

