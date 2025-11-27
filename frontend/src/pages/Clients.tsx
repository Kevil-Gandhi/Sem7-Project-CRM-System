import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import { clientApi, lookupApi } from '../services/api';
import { locationApi, Country, State, City } from '../services/locationApi';
import { Client, CreateClientDto, ClientType } from '../types';

const Clients: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [viewingClient, setViewingClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  
  // Location state
  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
  const [selectedState, setSelectedState] = useState<number | null>(null);
  
  const queryClient = useQueryClient();

  const { data: clients = [], isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: clientApi.getAll,
  });

  const { data: clientTypes = [] } = useQuery({
    queryKey: ['clientTypes'],
    queryFn: lookupApi.getClientTypes,
  });

  // Load countries on component mount
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const countriesData = await locationApi.getCountries();
        setCountries(countriesData);
      } catch (error) {
        // Failed to load countries
      }
    };
    loadCountries();
  }, []);

  // Load states when country changes
  useEffect(() => {
    const loadStates = async () => {
      if (selectedCountry) {
        try {
          const statesData = await locationApi.getStates(selectedCountry);
          setStates(statesData);
          setCities([]); // Clear cities when country changes
          setSelectedState(null);
        } catch (error) {
          // Failed to load states
        }
      } else {
        setStates([]);
        setCities([]);
      }
    };
    loadStates();
  }, [selectedCountry]);

  // Load cities when state changes
  useEffect(() => {
    const loadCities = async () => {
      if (selectedState) {
        try {
          const citiesData = await locationApi.getCities(selectedState);
          setCities(citiesData);
        } catch (error) {
          // Failed to load cities
        }
      } else {
        setCities([]);
      }
    };
    loadCities();
  }, [selectedState]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateClientDto>();

  const isAssociate = watch('isAssociate');

  const resetForm = () => {
    reset({
      firstName: '',
      middleName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
      clientTypeId: 1,
      isAssociate: false,
      isReferenced: false,
      associateType: '',
      associationTag: '',
      referrerName: '',
      relation: '',
      occupation: '',
      notes: '',
    });
    setSelectedCountry(null);
    setSelectedState(null);
    setStates([]);
    setCities([]);
  };

  const createMutation = useMutation({
    mutationFn: clientApi.create,
    onSuccess: (data) => {
      console.log('Create success:', data);
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      setShowForm(false);
      resetForm();
    },
    onError: (error: any) => {
      console.error('Create mutation error:', error);
      alert('Failed to create client: ' + (error.response?.data?.message || error.message));
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreateClientDto }) => {
      return clientApi.update(id, data);
    },
    onSuccess: (data) => {
      console.log('Update success:', data);
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      setShowForm(false);
      setEditingClient(null);
      resetForm();
    },
    onError: (error) => {
      console.error('Update error:', error);
      alert('Failed to update client: ' + error.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: clientApi.delete,
    onSuccess: (data) => {
      console.log('Delete success:', data);
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
    onError: (error) => {
      console.error('Delete error:', error);
      alert('Failed to delete client: ' + error.message);
    },
  });

  const onSubmit = (data: CreateClientDto) => {
    console.log('🚀 Form submitted:', data);
    
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You are not logged in. Please login first.');
      return;
    }
    
    // Validate required fields
    if (!data.firstName || !data.lastName || !data.email || !data.phone || !data.clientTypeId) {
      console.error('❌ Missing required fields:', {
        firstName: !!data.firstName,
        lastName: !!data.lastName,
        email: !!data.email,
        phone: !!data.phone,
        clientTypeId: !!data.clientTypeId
      });
      alert('Please fill all required fields');
      return;
    }
    
    // Send data with empty strings for optional fields (not null)
    const processedData = {
      firstName: data.firstName.trim(),
      middleName: data.middleName?.trim() || '',
      lastName: data.lastName.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      dateOfBirth: data.dateOfBirth && data.dateOfBirth.trim() ? data.dateOfBirth : null,
      addressLine1: data.addressLine1?.trim() || '',
      addressLine2: data.addressLine2?.trim() || '',
      city: data.city?.trim() || '',
      state: data.state?.trim() || '',
      postalCode: data.postalCode?.trim() || '',
      country: data.country?.trim() || '',
      clientTypeId: typeof data.clientTypeId === 'string' ? parseInt(data.clientTypeId) : data.clientTypeId,
      isAssociate: data.isAssociate || false,
      isReferenced: data.isReferenced || false,
      associateType: data.associateType?.trim() || '',
      associationTag: data.associationTag?.trim() || '',
      referrerName: data.referrerName?.trim() || '',
      relation: data.relation?.trim() || '',
      occupation: data.occupation?.trim() || '',
      notes: data.notes?.trim() || '',
    };
    
    console.log('📤 Sending processed data:', processedData);
    console.log('🔢 ClientTypeId type:', typeof processedData.clientTypeId, 'value:', processedData.clientTypeId);
    
    if (editingClient) {
      console.log('🔄 Updating client with ID:', editingClient.id);
      updateMutation.mutate({ id: editingClient.id, data: processedData });
    } else {
      console.log('➕ Creating new client');
      createMutation.mutate(processedData);
    }
  };

  const handleView = (client: Client) => {
    setViewingClient(client);
  };

  const handleEdit = async (client: Client) => {
    setEditingClient(client);
    
    // Reset form with client data, converting null to empty string
    reset({
      firstName: client.firstName || '',
      middleName: client.middleName || '',
      lastName: client.lastName || '',
      email: client.email || '',
      phone: client.phone || '',
      dateOfBirth: client.dateOfBirth ? client.dateOfBirth.split('T')[0] : '',
      addressLine1: client.addressLine1 || '',
      addressLine2: client.addressLine2 || '',
      city: client.city || '',
      state: client.state || '',
      postalCode: client.postalCode || '',
      country: client.country || '',
      clientTypeId: client.clientTypeId || 1,
      isAssociate: client.isAssociate || false,
      isReferenced: !!client.referrerName,
      associateType: client.associateType || '',
      associationTag: client.associationTag || '',
      referrerName: client.referrerName || '',
      relation: client.relation || '',
      occupation: client.occupation || '',
      notes: client.notes || '',
    });

    // Set location dropdowns based on existing client data
    try {
      if (client.country) {
        // Find and set country
        const country = countries.find(c => c.name === client.country);
        if (country) {
          setSelectedCountry(country.countryId);
          setValue('country', client.country);
          
          // Load and set states
          const statesData = await locationApi.getStates(country.countryId);
          setStates(statesData);
          
          if (client.state) {
            // Find and set state
            const state = statesData.find(s => s.name === client.state);
            if (state) {
              setSelectedState(state.stateId);
              setValue('state', client.state);
              
              // Load cities
              const citiesData = await locationApi.getCities(state.stateId);
              setCities(citiesData);
              setValue('city', client.city || '');
            }
          }
        }
      }
    } catch (error) {
      console.error('Failed to load location data for editing:', error);
    }

    setShowForm(true);
  };

  const handleDelete = (client: Client) => {
    console.log('Deleting client:', client);
    if (window.confirm(`Are you sure you want to delete ${client.firstName} ${client.lastName}?`)) {
      console.log('Deleting client with ID:', client.id);
      deleteMutation.mutate(client.id);
    }
  };

  const filteredClients = clients
    .filter((client) => {
      const matchesSearch = 
        client.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (client.email && client.email.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesType = !filterType || client.clientTypeId.toString() === filterType;
      
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      // Sort by ID descending (higher ID = newer client)
      return b.id - a.id;
    });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-600">Manage your client relationships</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingClient(null);
            resetForm();
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Client
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input w-full"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input w-full sm:w-48"
          >
            <option value="">All Types</option>
            {clientTypes.map((type) => (
              <option key={type.clientTypeId} value={type.clientTypeId}>
                {type.typeName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Client Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            {editingClient ? 'Edit Client' : 'Add New Client'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Form Validation Errors */}
            {Object.keys(errors).length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <p className="text-red-600 text-sm font-medium">Please fix the following errors:</p>
                <ul className="text-red-600 text-sm mt-1 list-disc list-inside">
                  {Object.entries(errors).map(([field, error]) => (
                    <li key={field}>{error?.message}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                <input
                  {...register('firstName', { required: 'First name is required' })}
                  className="input"
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name</label>
                <input
                  {...register('middleName')}
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                <input
                  {...register('lastName', { required: 'Last name is required' })}
                  className="input"
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  {...register('email', { 
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className="input"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <input
                  {...register('phone', { required: 'Phone is required' })}
                  className="input"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  {...register('dateOfBirth')}
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                <select
                  {...register('occupation')}
                  className="input"
                >
                  <option value="">Select Occupation</option>
                  <option value="Business Owner">Business Owner</option>
                  <option value="Employee">Employee</option>
                  <option value="Professional">Professional</option>
                  <option value="Consultant">Consultant</option>
                  <option value="Freelancer">Freelancer</option>
                  <option value="Retired">Retired</option>
                  <option value="Student">Student</option>
                  <option value="Homemaker">Homemaker</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1</label>
                <input
                  {...register('addressLine1')}
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 2</label>
                <input
                  {...register('addressLine2')}
                  className="input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <select
                  {...register('country')}
                  onChange={(e) => {
                    const countryName = e.target.value;
                    const country = countries.find(c => c.name === countryName);
                    setSelectedCountry(country?.countryId || null);
                    setValue('country', countryName);
                    // Reset state and city when country changes
                    setValue('state', '');
                    setValue('city', '');
                    setSelectedState(null);
                    setCities([]);
                  }}
                  className="input"
                >
                  <option value="">Select Country</option>
                  {countries.map((country) => (
                    <option key={country.countryId} value={country.name}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                <select
                  {...register('state')}
                  onChange={(e) => {
                    const stateName = e.target.value;
                    const state = states.find(s => s.name === stateName);
                    setSelectedState(state?.stateId || null);
                    setValue('state', stateName);
                    // Reset city when state changes
                    setValue('city', '');
                  }}
                  className="input"
                  disabled={!selectedCountry}
                >
                  <option value="">Select State</option>
                  {states.map((state) => (
                    <option key={state.stateId} value={state.name}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <select
                  {...register('city')}
                  onChange={(e) => {
                    setValue('city', e.target.value);
                  }}
                  className="input"
                  disabled={!selectedState && !editingClient}
                >
                  <option value="">Select City</option>
                  {cities.map((city) => (
                    <option key={city.cityId} value={city.name}>
                      {city.name}
                    </option>
                  ))}
                </select>
                {!selectedState && !editingClient && (
                  <p className="mt-1 text-sm text-gray-500">Please select a state first</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                <input
                  {...register('postalCode')}
                  className="input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client Type *</label>
                <select
                  {...register('clientTypeId', { required: 'Client type is required' })}
                  className="input"
                >
                  <option value="">Select Client Type</option>
                  {clientTypes.map((type) => (
                    <option key={type.clientTypeId} value={type.clientTypeId}>
                      {type.typeName}
                    </option>
                  ))}
                </select>
                {errors.clientTypeId && (
                  <p className="mt-1 text-sm text-red-600">{errors.clientTypeId.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    {...register('isAssociate')}
                    className="mr-2"
                  />
                  <label className="text-sm font-medium text-gray-700">Is Associate</label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    {...register('isReferenced')}
                    className="mr-2"
                  />
                  <label className="text-sm font-medium text-gray-700">Is Referenced</label>
                </div>
              </div>
            </div>

            {watch('isReferenced') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reference Name</label>
                <input
                  {...register('referrerName')}
                  className="input"
                  placeholder="Who referred this client?"
                />
              </div>
            )}

            {isAssociate && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Associate Type</label>
                  <select
                    {...register('associateType')}
                    className="input"
                  >
                    <option value="">Select Type</option>
                    <option value="Family Member">Family Member</option>
                    <option value="Business Partner">Business Partner</option>
                    <option value="Friend">Friend</option>
                    <option value="Colleague">Colleague</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Association Tag</label>
                  <input
                    {...register('associationTag')}
                    className="input"
                    placeholder="e.g., Spouse, Partner"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Relation</label>
                  <input
                    {...register('relation')}
                    className="input"
                    placeholder="Relationship description"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                {...register('notes')}
                rows={3}
                className="input"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingClient(null);
                  resetForm();
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50"
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  editingClient ? 'Update Client' : 'Create Client'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Clients Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  City
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredClients.map((client) => (
                <tr key={client.clientId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {client.firstName} {client.lastName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{client.email || 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{client.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{client.city || 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {clientTypes.find(t => t.clientTypeId === client.clientTypeId)?.typeName || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleView(client)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Client"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(client)}
                        className="text-indigo-600 hover:text-indigo-900"
                        title="Edit Client"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(client)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Client"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No clients found.</p>
        </div>
      )}

      {/* View Client Modal */}
      {viewingClient && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Client Details</h3>
                <button
                  onClick={() => setViewingClient(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">First Name</label>
                  <p className="mt-1 text-sm text-gray-900">{viewingClient.firstName}</p>
                </div>
                
                {viewingClient.middleName && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Middle Name</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingClient.middleName}</p>
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Last Name</label>
                  <p className="mt-1 text-sm text-gray-900">{viewingClient.lastName}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <p className="mt-1 text-sm text-gray-900">{viewingClient.phone}</p>
                </div>
                
                {viewingClient.email && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingClient.email}</p>
                  </div>
                )}
                
                {viewingClient.addressLine1 && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <p className="mt-1 text-sm text-gray-900">
                      {viewingClient.addressLine1}
                      {viewingClient.addressLine2 && <br />}
                      {viewingClient.addressLine2}
                    </p>
                  </div>
                )}
                
                {viewingClient.city && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">City</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingClient.city}</p>
                  </div>
                )}
                
                {viewingClient.state && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">State</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingClient.state}</p>
                  </div>
                )}
                
                {viewingClient.postalCode && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Postal Code</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingClient.postalCode}</p>
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Client Type</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {clientTypes.find(t => t.clientTypeId === viewingClient.clientTypeId)?.typeName || 'N/A'}
                  </p>
                </div>
                
                {viewingClient.occupation && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Occupation</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingClient.occupation}</p>
                  </div>
                )}

                {viewingClient.referrerName && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Referrer Name</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingClient.referrerName}</p>
                  </div>
                )}

                {viewingClient.isAssociate && (
                  <>
                    {viewingClient.associateType && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Associate Type</label>
                        <p className="mt-1 text-sm text-gray-900">{viewingClient.associateType}</p>
                      </div>
                    )}
                    
                    {viewingClient.associationTag && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Association Tag</label>
                        <p className="mt-1 text-sm text-gray-900">{viewingClient.associationTag}</p>
                      </div>
                    )}
                    
                    {viewingClient.relation && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Relation</label>
                        <p className="mt-1 text-sm text-gray-900">{viewingClient.relation}</p>
                      </div>
                    )}
                  </>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <p className="mt-1 text-sm text-gray-900">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      viewingClient.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {viewingClient.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Created At</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(viewingClient.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setViewingClient(null)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;
