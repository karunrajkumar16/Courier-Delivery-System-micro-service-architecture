# Courier Service Management System

A modern full-stack application for managing courier services, built with React TypeScript frontend and Node.js backend.

## Features

### 🎯 Core Functionality
- **User Authentication** - Register/Login with JWT tokens
- **Dashboard** - Overview of courier operations with statistics
- **Courier Management** - Add, edit, view courier profiles
- **Product Catalog** - Manage deliverable products
- **Order Placement** - Create new delivery orders
- **Order Tracking** - Track shipment status in real-time

### 🛠 Technical Features
- **Modern React Frontend** - Built with TypeScript, Vite, and Tailwind CSS
- **Responsive Design** - Works seamlessly on desktop and mobile
- **RESTful API** - Clean Node.js/Express backend
- **Authentication** - JWT-based secure authentication
- **Real-time Updates** - Dynamic data updates without page refresh

## Project Structure

```
courier-service/
├── backend/                 # Node.js/Express API server
│   ├── src/
│   │   ├── routes/         # API route handlers
│   │   ├── utils/          # Authentication utilities
│   │   └── server.js       # Main server file
│   └── package.json
├── react-frontend/          # React TypeScript frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # API service and utilities
│   │   └── types/          # TypeScript type definitions
│   └── package.json
├── frontend/               # Legacy frontend (can be removed)
└── start-dev.sh           # Development startup script
```

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation & Setup

1. **Clone and navigate to the project:**
   ```bash
   cd /workspace  # or wherever your project is located
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../react-frontend
   npm install
   ```

4. **Start development servers:**
   ```bash
   cd ..
   ./start-dev.sh
   ```

   Or manually:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Frontend
   cd react-frontend
   npm run dev
   ```

### Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000
- **API Health Check:** http://localhost:3000/health

## Usage Guide

### 1. Authentication
- **Register:** Create a new account with name, email, and password
- **Login:** Sign in with your credentials
- The system uses JWT tokens stored in localStorage

### 2. Dashboard
- View courier statistics and recent activity
- Monitor active couriers and delivery performance
- Quick overview of system status

### 3. Courier Management
- **View Couriers:** Browse all registered couriers with their details
- **Add Courier:** Register new couriers with contact info and vehicle details
- **Edit Courier:** Update courier information, status, and ratings
- **Courier Profiles:** Detailed view with statistics and performance metrics

### 4. Product Catalog
- **Manage Products:** Add and edit deliverable products
- **Product Details:** Include descriptions, weights, and pricing
- **Search Products:** Find products quickly with search functionality

### 5. Place Orders
- **Create Orders:** Select products, set pickup/delivery addresses
- **Assign Couriers:** Choose specific couriers or auto-assign
- **Track Orders:** Get tracking IDs for order monitoring
- **Customer Info:** Capture customer details for deliveries

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Couriers
- `GET /api/couriers` - List all couriers
- `POST /api/couriers` - Create new courier
- `GET /api/couriers/:id` - Get courier details
- `PUT /api/couriers/:id` - Update courier
- `DELETE /api/couriers/:id` - Delete courier

### Products
- `GET /api/products` - List all products
- `POST /api/products` - Create product (requires auth)
- `GET /api/products/:id` - Get product details
- `PUT /api/products/:id` - Update product (requires auth)
- `DELETE /api/products/:id` - Delete product (requires auth)

### Tracking/Shipments
- `POST /api/tracking` - Create shipment (requires auth)
- `GET /api/tracking/:trackingId` - Get shipment status
- `POST /api/tracking/:trackingId/status` - Update shipment status (requires auth)

## Development

### Technologies Used

**Frontend:**
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- Axios for API communication
- Lucide React for icons

**Backend:**
- Node.js with Express
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests
- Morgan for logging
- Helmet for security

### Sample Data
The application comes with pre-loaded sample data:
- 3 sample couriers with different statuses
- 3 sample products with various details
- Sample user accounts for testing

### Environment Variables
Create `.env` files as needed:

**Backend (.env):**
```
PORT=3000
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

**Frontend (.env):**
```
VITE_API_URL=http://localhost:3000
```

## Production Deployment

### Backend
1. Set environment variables
2. Install dependencies: `npm install --production`
3. Start server: `npm start`

### Frontend
1. Build production assets: `npm run build`
2. Serve the `dist` folder with a web server

### Docker (Optional)
The application can be containerized using Docker for easier deployment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For issues and questions:
1. Check the existing issues
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs

---

**Happy Coding! 🚀**