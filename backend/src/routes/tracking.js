const { Router } = require('express');
const { authMiddleware, optionalAuth } = require('../utils/auth');

const router = Router();

// In-memory tracking store
// shipmentId -> shipment
const shipments = new Map();
let nextShipmentId = 1000;

// Create a shipment with a trackingId (requires auth)
router.post('/', authMiddleware, (req, res) => {
	const { productId, origin, destination, courierId } = req.body || {};
	if (!productId || !origin || !destination) {
		return res.status(400).json({ error: 'productId, origin, destination are required' });
	}
	const id = nextShipmentId++;
	const trackingId = `TRK-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
	const shipment = {
		id,
		trackingId,
		productId,
		courierId: courierId ?? null,
		origin,
		destination,
		status: 'created',
		history: [{ status: 'created', at: new Date().toISOString(), note: 'Shipment created' }],
		createdAt: new Date().toISOString(),
	};
	shipments.set(trackingId, shipment);
	res.status(201).json({ data: shipment });
});

// Get a shipment by trackingId (public)
router.get('/:trackingId', optionalAuth, (req, res) => {
	const { trackingId } = req.params;
	if (!shipments.has(trackingId)) return res.status(404).json({ error: 'Tracking not found' });
	res.json({ data: shipments.get(trackingId) });
});

// Update status (requires auth)
router.post('/:trackingId/status', authMiddleware, (req, res) => {
	const { trackingId } = req.params;
	const { status, note } = req.body || {};
	if (!status) return res.status(400).json({ error: 'status is required' });
	if (!shipments.has(trackingId)) return res.status(404).json({ error: 'Tracking not found' });
	const shipment = shipments.get(trackingId);
	shipment.status = status;
	shipment.history.push({ status, at: new Date().toISOString(), note: note || null });
	shipment.updatedAt = new Date().toISOString();
	res.json({ data: shipment });
});

module.exports = router;

