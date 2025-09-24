import React, { useState, useEffect } from 'react';
import { 
  Package, 
  MapPin, 
  User, 
  Calendar,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Courier, Product, CreateShipmentData } from '../types';
import apiService from '../utils/api';

interface OrderForm extends CreateShipmentData {
  customerName: string;
  customerPhone: string;
  notes?: string;
}

export default function PlaceOrder() {
  const [couriers, setCouriers] = useState<Courier[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [trackingId, setTrackingId] = useState('');

  const [formData, setFormData] = useState<OrderForm>({
    productId: 0,
    origin: '',
    destination: '',
    courierId: undefined,
    customerName: '',
    customerPhone: '',
    notes: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [couriersData, productsData] = await Promise.all([
        apiService.getCouriers(),
        apiService.getProducts(),
      ]);
      setCouriers(couriersData.filter(c => c.status === 'active'));
      setProducts(productsData);
    } catch (error) {
      console.error('Error loading data:', error);
      setError('Failed to load data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const shipmentData: CreateShipmentData = {
        productId: formData.productId,
        origin: formData.origin,
        destination: formData.destination,
        courierId: formData.courierId,
      };

      const shipment = await apiService.createShipment(shipmentData);
      setTrackingId(shipment.trackingId);
      setSuccess(true);
      
      // Reset form
      setFormData({
        productId: 0,
        origin: '',
        destination: '',
        courierId: undefined,
        customerName: '',
        customerPhone: '',
        notes: '',
      });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof OrderForm, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const selectedProduct = products.find(p => p.id === formData.productId);
  const selectedCourier = couriers.find(c => c.id === formData.courierId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="text-center">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
            <h2 className="mt-4 text-2xl font-bold text-gray-900">Order Placed Successfully!</h2>
            <p className="mt-2 text-gray-600">
              Your order has been created and assigned to a courier.
            </p>
            
            <div className="mt-6 bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Tracking Information</h3>
              <div className="text-2xl font-mono font-bold text-primary-600">
                {trackingId}
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Save this tracking ID to monitor your delivery status
              </p>
            </div>

            <div className="mt-6 flex justify-center space-x-4">
              <button
                onClick={() => setSuccess(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Place Another Order
              </button>
              <button
                onClick={() => window.open(`/tracking/${trackingId}`, '_blank')}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Place New Order</h1>
          <p className="mt-1 text-sm text-gray-500">
            Create a new delivery order and assign it to a courier
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <div className="ml-3">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Customer Information */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                <User className="inline h-5 w-5 mr-2" />
                Customer Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => handleInputChange('customerName', e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Customer Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.customerPhone}
                    onChange={(e) => handleInputChange('customerPhone', e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
            </div>

            {/* Product Selection */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                <Package className="inline h-5 w-5 mr-2" />
                Product Selection
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Select Product *
                </label>
                <select
                  required
                  value={formData.productId}
                  onChange={(e) => handleInputChange('productId', parseInt(e.target.value))}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value={0}>Choose a product...</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} {product.price ? `- $${product.price}` : ''}
                    </option>
                  ))}
                </select>
                {selectedProduct && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-md">
                    <p className="text-sm text-gray-600">{selectedProduct.description}</p>
                    {selectedProduct.weight && (
                      <p className="text-sm text-gray-500 mt-1">Weight: {selectedProduct.weight}kg</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              <MapPin className="inline h-5 w-5 mr-2" />
              Delivery Information
            </h3>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Pickup Address *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.origin}
                  onChange={(e) => handleInputChange('origin', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter full pickup address..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Delivery Address *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.destination}
                  onChange={(e) => handleInputChange('destination', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter full delivery address..."
                />
              </div>
            </div>
          </div>

          {/* Courier Assignment */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              <Calendar className="inline h-5 w-5 mr-2" />
              Courier Assignment
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Assign Courier (Optional)
                </label>
                <select
                  value={formData.courierId || ''}
                  onChange={(e) => handleInputChange('courierId', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Auto-assign to available courier</option>
                  {couriers.map((courier) => (
                    <option key={courier.id} value={courier.id}>
                      {courier.name} - {courier.vehicle || 'No vehicle info'}
                    </option>
                  ))}
                </select>
                {selectedCourier && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedCourier.name}</p>
                        <p className="text-sm text-gray-500">{selectedCourier.phone}</p>
                      </div>
                      {selectedCourier.rating && (
                        <div className="text-sm text-gray-600">
                          ⭐ {selectedCourier.rating}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Special Instructions
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Any special delivery instructions..."
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Product:</span>
                <span className="text-gray-900">
                  {selectedProduct?.name || 'No product selected'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Customer:</span>
                <span className="text-gray-900">
                  {formData.customerName || 'Not specified'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Courier:</span>
                <span className="text-gray-900">
                  {selectedCourier?.name || 'Auto-assign'}
                </span>
              </div>
              {selectedProduct?.price && (
                <div className="flex justify-between pt-2 border-t">
                  <span className="font-medium text-gray-900">Total:</span>
                  <span className="font-medium text-gray-900">
                    ${selectedProduct.price}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !formData.productId || !formData.origin || !formData.destination || !formData.customerName || !formData.customerPhone}
              className="px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating Order...' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}