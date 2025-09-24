const { Router } = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const router = Router();

// In-memory users store
const usersByEmail = new Map();

function generateToken(user) {
	const payload = { id: user.id, email: user.email, name: user.name };
	const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
	return jwt.sign(payload, secret, { expiresIn: '7d' });
}

let nextUserId = 1;

router.post('/register', async (req, res, next) => {
	try {
		const { name, email, password } = req.body || {};
		if (!name || !email || !password) {
			return res.status(400).json({ error: 'name, email, password are required' });
		}
		const lower = String(email).toLowerCase();
		if (usersByEmail.has(lower)) {
			return res.status(409).json({ error: 'Email already registered' });
		}
		const passwordHash = await bcrypt.hash(password, 10);
		const user = { id: nextUserId++, name, email: lower, passwordHash, createdAt: new Date().toISOString() };
		usersByEmail.set(lower, user);
		const token = generateToken(user);
		res.status(201).json({ data: { id: user.id, name: user.name, email: user.email }, token });
	} catch (err) {
		next(err);
	}
});

router.post('/login', async (req, res, next) => {
	try {
		const { email, password } = req.body || {};
		if (!email || !password) {
			return res.status(400).json({ error: 'email and password are required' });
		}
		const lower = String(email).toLowerCase();
		const user = usersByEmail.get(lower);
		if (!user) return res.status(401).json({ error: 'Invalid credentials' });
		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
		const token = generateToken(user);
		res.json({ data: { id: user.id, name: user.name, email: user.email }, token });
	} catch (err) {
		next(err);
	}
});

module.exports = router;

