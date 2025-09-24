const { Router } = require('express');
const { authMiddleware } = require('../utils/auth');

const router = Router();

// In-memory product store
const products = new Map();
let nextProductId = 1;

// Add some sample products
const sampleProducts = [
	{
		id: nextProductId++,
		name: 'Electronics Package',
		description: 'Smartphone and accessories',
		weight: 0.8,
		price: 299.99,
		createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
	},
	{
		id: nextProductId++,
		name: 'Documents Envelope',
		description: 'Important legal documents',
		weight: 0.1,
		price: 15.00,
		createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
	},
	{
		id: nextProductId++,
		name: 'Food Delivery',
		description: 'Hot meal from restaurant',
		weight: 1.2,
		price: 25.50,
		createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
	}
];

sampleProducts.forEach(product => products.set(product.id, product));

// List products
router.get('/', (req, res) => {
	res.json({ data: Array.from(products.values()) });
});

// Create product (requires auth)
router.post('/', authMiddleware, (req, res) => {
	const { name, description, weight, price } = req.body || {};
	if (!name) return res.status(400).json({ error: 'name is required' });
	const id = nextProductId++;
	const product = { id, name, description: description || null, weight: weight ?? null, price: price ?? null, createdAt: new Date().toISOString() };
	products.set(id, product);
	res.status(201).json({ data: product });
});

// Get product by id
router.get('/:id', (req, res) => {
	const id = Number(req.params.id);
	if (!products.has(id)) return res.status(404).json({ error: 'Product not found' });
	res.json({ data: products.get(id) });
});

// Update product (requires auth)
router.put('/:id', authMiddleware, (req, res) => {
	const id = Number(req.params.id);
	if (!products.has(id)) return res.status(404).json({ error: 'Product not found' });
	const existing = products.get(id);
	const { name, description, weight, price } = req.body || {};
	const updated = {
		...existing,
		name: name ?? existing.name,
		description: description ?? existing.description,
		weight: weight ?? existing.weight,
		price: price ?? existing.price,
		updatedAt: new Date().toISOString(),
	};
	products.set(id, updated);
	res.json({ data: updated });
});

// Delete product (requires auth)
router.delete('/:id', authMiddleware, (req, res) => {
	const id = Number(req.params.id);
	if (!products.has(id)) return res.status(404).json({ error: 'Product not found' });
	products.delete(id);
	res.status(204).send();
});

module.exports = router;

