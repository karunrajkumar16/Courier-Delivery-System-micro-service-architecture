const { Router } = require('express');

const router = Router();

// In-memory store (placeholder)
const couriers = new Map();
let autoId = 1;

// Add some sample data
const sampleCouriers = [
	{
		id: autoId++,
		name: 'John Doe',
		phone: '+1-555-0123',
		vehicle: 'Motorcycle',
		location: 'Downtown',
		status: 'active',
		rating: 4.8,
		totalDeliveries: 156,
		createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
	},
	{
		id: autoId++,
		name: 'Jane Smith',
		phone: '+1-555-0124',
		vehicle: 'Bicycle',
		location: 'Midtown',
		status: 'active',
		rating: 4.9,
		totalDeliveries: 203,
		createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
	},
	{
		id: autoId++,
		name: 'Mike Johnson',
		phone: '+1-555-0125',
		vehicle: 'Van',
		location: 'Uptown',
		status: 'busy',
		rating: 4.7,
		totalDeliveries: 89,
		createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
	}
];

sampleCouriers.forEach(courier => couriers.set(courier.id, courier));

// List couriers
router.get('/', (req, res) => {
	const items = Array.from(couriers.values());
	res.json({ data: items });
});

// Get courier by id
router.get('/:id', (req, res) => {
	const id = Number(req.params.id);
	if (!couriers.has(id)) return res.status(404).json({ error: 'Courier not found' });
	res.json({ data: couriers.get(id) });
});

// Create courier
router.post('/', (req, res) => {
	const { name, phone, vehicle, location, status } = req.body || {};
	if (!name) return res.status(400).json({ error: 'name is required' });
	if (!phone) return res.status(400).json({ error: 'phone is required' });
	const id = autoId++;
	const courier = { 
		id, 
		name, 
		phone, 
		vehicle: vehicle || null,
		location: location || null,
		status: status || 'active',
		rating: null,
		totalDeliveries: 0,
		createdAt: new Date().toISOString() 
	};
	couriers.set(id, courier);
	res.status(201).json({ data: courier });
});

// Update courier
router.put('/:id', (req, res) => {
	const id = Number(req.params.id);
	if (!couriers.has(id)) return res.status(404).json({ error: 'Courier not found' });
	const existing = couriers.get(id);
	const { name, phone, vehicle, location, status, rating } = req.body || {};
	const updated = { 
		...existing, 
		name: name ?? existing.name, 
		phone: phone ?? existing.phone,
		vehicle: vehicle ?? existing.vehicle,
		location: location ?? existing.location,
		status: status ?? existing.status,
		rating: rating ?? existing.rating,
		updatedAt: new Date().toISOString() 
	};
	couriers.set(id, updated);
	res.json({ data: updated });
});

// Delete courier
router.delete('/:id', (req, res) => {
	const id = Number(req.params.id);
	if (!couriers.has(id)) return res.status(404).json({ error: 'Courier not found' });
	couriers.delete(id);
	res.status(204).send();
});

module.exports = router;

