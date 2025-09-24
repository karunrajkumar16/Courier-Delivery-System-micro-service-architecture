import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Phone, 
  Car, 
  MapPin,
  Star,
  User
} from 'lucide-react';
import { Courier, CreateCourierData } from '../types';
import apiService from '../utils/api';

export default function Couriers() {
  const [couriers, setCouriers] = useState<Courier[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCourier, setEditingCourier] = useState<Courier | null>(null);
  const [selectedCourier, setSelectedCourier] = useState<Courier | null>(null);

  useEffect(() => {
    loadCouriers();
  }, []);

  const loadCouriers = async () => {
    try {
      setIsLoading(true);
      const data = await apiService.getCouriers();
      setCouriers(data);
    } catch (error) {
      console.error('Error loading couriers:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCourier = async (data: CreateCourierData) => {
    try {
      const newCourier = await apiService.createCourier(data);
      setCouriers(prev => [...prev, newCourier]);
      setShowAddModal(false);
    } catch (error) {
      console.error('Error creating courier:', error);
    }
  };

  const handleUpdateCourier = async (id: number, data: Partial<CreateCourierData>) => {
    try {
      const updatedCourier = await apiService.updateCourier(id, data);
      setCouriers(prev => prev.map(c => c.id === id ? updatedCourier : c));
      setEditingCourier(null);
    } catch (error) {
      console.error('Error updating courier:', error);
    }
  };

  const handleDeleteCourier = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this courier?')) {
      try {
        await apiService.deleteCourier(id);
        setCouriers(prev => prev.filter(c => c.id !== id));
      } catch (error) {
        console.error('Error deleting courier:', error);
      }
    }
  };

  const filteredCouriers = couriers.filter(courier =>
    courier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    courier.phone.includes(searchTerm)
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Couriers</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your courier network
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Courier
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search couriers by name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      {/* Couriers Grid */}
      {filteredCouriers.length === 0 ? (
        <div className="text-center py-12">
          <User className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No couriers found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding a new courier.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCouriers.map((courier) => (
            <div key={courier.id} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-lg font-medium text-primary-600">
                        {courier.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {courier.name}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <Phone className="h-4 w-4 mr-1" />
                      {courier.phone}
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {courier.vehicle && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Car className="h-4 w-4 mr-2 text-gray-400" />
                      {courier.vehicle}
                    </div>
                  )}
                  {courier.location && (
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                      {courier.location}
                    </div>
                  )}
                  {courier.rating && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Star className="h-4 w-4 mr-2 text-yellow-400 fill-current" />
                      {courier.rating} rating
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      courier.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : courier.status === 'busy'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {courier.status || 'active'}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedCourier(courier)}
                      className="text-primary-600 hover:text-primary-900 text-sm font-medium"
                    >
                      View Profile
                    </button>
                    <button
                      onClick={() => setEditingCourier(courier)}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteCourier(courier.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Courier Modal */}
      {showAddModal && (
        <CourierModal
          title="Add New Courier"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddCourier}
        />
      )}

      {/* Edit Courier Modal */}
      {editingCourier && (
        <CourierModal
          title="Edit Courier"
          courier={editingCourier}
          onClose={() => setEditingCourier(null)}
          onSubmit={(data) => handleUpdateCourier(editingCourier.id, data)}
        />
      )}

      {/* Courier Profile Modal */}
      {selectedCourier && (
        <CourierProfileModal
          courier={selectedCourier}
          onClose={() => setSelectedCourier(null)}
        />
      )}
    </div>
  );
}

interface CourierModalProps {
  title: string;
  courier?: Courier;
  onClose: () => void;
  onSubmit: (data: CreateCourierData) => void;
}

function CourierModal({ title, courier, onClose, onSubmit }: CourierModalProps) {
  const [formData, setFormData] = useState<CreateCourierData>({
    name: courier?.name || '',
    phone: courier?.phone || '',
    vehicle: courier?.vehicle || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Vehicle</label>
              <input
                type="text"
                value={formData.vehicle}
                onChange={(e) => setFormData(prev => ({ ...prev, vehicle: e.target.value }))}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="e.g., Motorcycle, Bicycle, Van"
              />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
              >
                {courier ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

interface CourierProfileModalProps {
  courier: Courier;
  onClose: () => void;
}

function CourierProfileModal({ courier, onClose }: CourierProfileModalProps) {
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Courier Profile</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-medium text-primary-600">
                  {courier.name.charAt(0)}
                </span>
              </div>
              <div className="ml-4">
                <h4 className="text-xl font-semibold text-gray-900">{courier.name}</h4>
                <p className="text-sm text-gray-500">Courier ID: #{courier.id}</p>
              </div>
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-gray-900">{courier.phone}</span>
              </div>
              
              {courier.vehicle && (
                <div className="flex items-center">
                  <Car className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-900">{courier.vehicle}</span>
                </div>
              )}
              
              {courier.location && (
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-900">{courier.location}</span>
                </div>
              )}
              
              {courier.rating && (
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-current mr-3" />
                  <span className="text-gray-900">{courier.rating} / 5.0</span>
                </div>
              )}
            </div>

            <div className="border-t pt-4">
              <h5 className="text-sm font-medium text-gray-900 mb-2">Statistics</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Total Deliveries</p>
                  <p className="font-semibold text-gray-900">{courier.totalDeliveries || 0}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      courier.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : courier.status === 'busy'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {courier.status || 'active'}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-xs text-gray-500">
                Member since {new Date(courier.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}