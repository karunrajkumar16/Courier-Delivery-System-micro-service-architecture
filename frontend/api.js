// Simple API client for Courier Service backend
const API_BASE = "http://localhost:3000";

let authToken = null;

export function setToken(token) {
	authToken = token || null;
	try { localStorage.setItem('jwt', authToken || ''); } catch (_) {}
}

export function getToken() {
	if (authToken) return authToken;
	try {
		const saved = localStorage.getItem('jwt');
		if (saved) authToken = saved;
	} catch (_) {}
	return authToken;
}

async function request(path, { method = 'GET', body, headers = {} } = {}) {
	const token = getToken();
	const res = await fetch(`${API_BASE}${path}`, {
		method,
		headers: {
			'Content-Type': 'application/json',
			...(token ? { Authorization: `Bearer ${token}` } : {}),
			...headers,
		},
		body: body ? JSON.stringify(body) : undefined,
	});
	const isJson = (res.headers.get('content-type') || '').includes('application/json');
	const data = isJson ? await res.json().catch(() => ({})) : null;
	if (!res.ok) {
		throw new Error((data && data.error) || `Request failed: ${res.status}`);
	}
	return data;
}

// Auth
export async function registerUser({ name, email, password }) {
	const r = await request('/api/auth/register', { method: 'POST', body: { name, email, password } });
	if (r.token) setToken(r.token);
	return r;
}

export async function loginUser({ email, password }) {
	const r = await request('/api/auth/login', { method: 'POST', body: { email, password } });
	if (r.token) setToken(r.token);
	return r;
}

// Couriers
export async function listCouriers() {
	const r = await request('/api/couriers');
	return r.data || [];
}

export async function createCourierApi(payload) {
	const r = await request('/api/couriers', { method: 'POST', body: payload });
	return r.data;
}

// Products
export async function listProducts() {
	const r = await request('/api/products');
	return r.data || [];
}

export async function createProduct(payload) {
	const r = await request('/api/products', { method: 'POST', body: payload });
	return r.data;
}

export async function updateProduct(id, payload) {
	const r = await request(`/api/products/${id}`, { method: 'PUT', body: payload });
	return r.data;
}

export async function deleteProduct(id) {
	await request(`/api/products/${id}`, { method: 'DELETE' });
}

// Tracking
export async function createShipment(payload) {
	const r = await request('/api/tracking', { method: 'POST', body: payload });
	return r.data;
}

export async function getTracking(trackingId) {
	const r = await request(`/api/tracking/${encodeURIComponent(trackingId)}`);
	return r.data;
}
