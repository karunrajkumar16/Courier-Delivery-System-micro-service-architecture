import { setToken, getToken, registerUser, loginUser, listCouriers, createCourierApi, listProducts, createProduct, createShipment, getTracking } from "./api.js";

function setAuthStatus() {
	const status = document.getElementById("auth-status");
	const token = getToken();
	status.textContent = token ? "Authenticated" : "Not authenticated";
}

function renderCouriers(items) {
	const list = document.getElementById("courier-list");
	list.innerHTML = "";
	for (const c of items) {
		const li = document.createElement("li");
		li.textContent = `#${c.id} ${c.name} - ${c.phone} (${c.vehicle || 'No vehicle'})`;
		list.appendChild(li);
	}
}
function renderProducts(items) {
	const list = document.getElementById("product-list");
	list.innerHTML = "";
	for (const p of items) {
		const li = document.createElement("li");
		li.textContent = `#${p.id} ${p.name} - $${p.price ?? 0}`;
		list.appendChild(li);
	}
}

async function refresh() {
	const items = await listCouriers();
	renderCouriers(items);
	const prods = await listProducts().catch(() => []);
	renderProducts(prods);
	setAuthStatus();
}

document.getElementById("create-form").addEventListener("submit", async (e) => {
	e.preventDefault();
	const name = document.getElementById("name").value.trim();
	const phone = document.getElementById("phone").value.trim();
	const vehicle = document.getElementById("vehicle").value.trim();
	if (!name || !phone || !vehicle) return;
	await createCourierApi({ name, phone, vehicle }).catch((err) => alert(err.message));
	(e.target).reset();
	refresh();
});

// Auth handlers
document.getElementById("register-form").addEventListener("submit", async (e) => {
	e.preventDefault();
	const name = document.getElementById("reg-name").value.trim();
	const email = document.getElementById("reg-email").value.trim();
	const password = document.getElementById("reg-password").value;
	try {
		await registerUser({ name, email, password });
		setAuthStatus();
		alert("Registered and logged in");
	} catch (err) { alert(err.message); }
});

document.getElementById("login-form").addEventListener("submit", async (e) => {
	e.preventDefault();
	const email = document.getElementById("login-email").value.trim();
	const password = document.getElementById("login-password").value;
	try {
		await loginUser({ email, password });
		setAuthStatus();
		alert("Logged in");
	} catch (err) { alert(err.message); }
});

document.getElementById("logout-btn").addEventListener("click", () => {
	setToken("");
	setAuthStatus();
	alert("Logged out");
});

// Product handlers
document.getElementById("product-form").addEventListener("submit", async (e) => {
	e.preventDefault();
	const name = document.getElementById("prod-name").value.trim();
	const description = document.getElementById("prod-desc").value.trim();
	const priceStr = document.getElementById("prod-price").value;
	const price = priceStr ? Number(priceStr) : undefined;
	try {
		await createProduct({ name, description, price });
		(e.target).reset();
		refresh();
	} catch (err) { alert(err.message); }
});

// Tracking handlers
document.getElementById("tracking-create-form").addEventListener("submit", async (e) => {
	e.preventDefault();
	const productId = Number(document.getElementById("track-productId").value);
	const origin = document.getElementById("track-origin").value.trim();
	const destination = document.getElementById("track-destination").value.trim();
	const courierIdStr = document.getElementById("track-courierId").value;
	const courierId = courierIdStr ? Number(courierIdStr) : undefined;
	try {
		const s = await createShipment({ productId, origin, destination, courierId });
		document.getElementById("tracking-output").textContent = JSON.stringify(s, null, 2);
		(e.target).reset();
	} catch (err) { alert(err.message); }
});

document.getElementById("tracking-get-form").addEventListener("submit", async (e) => {
	e.preventDefault();
	const trackingId = document.getElementById("track-id").value.trim();
	try {
		const s = await getTracking(trackingId);
		document.getElementById("tracking-output").textContent = JSON.stringify(s, null, 2);
	} catch (err) { alert(err.message); }
});

refresh();












