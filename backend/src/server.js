require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const couriersRouter = require('./routes/couriers');
const authRouter = require('./routes/auth');
const productsRouter = require('./routes/products');
const trackingRouter = require('./routes/tracking');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Root
app.get('/', (req, res) => {
	res.status(200).json({
		message: 'Courier Service API',
		endpoints: ['/health', '/api/auth/*', '/api/couriers/*', '/api/products/*', '/api/tracking/*'],
	});
});

// Health endpoint
app.get('/health', (req, res) => {
	res.status(200).json({ status: 'ok', service: 'couriers', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/couriers', couriersRouter);
app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/tracking', trackingRouter);

// 404 handler
app.use((req, res) => {
	res.status(404).json({ error: 'Not Found' });
});

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
	const statusCode = err.status || 500;
	res.status(statusCode).json({
		error: err.message || 'Internal Server Error',
	});
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
	// eslint-disable-next-line no-console
	console.log(`Couriers service listening on port ${port}`);
});

module.exports = app;

