import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Search, Edit, Trash2, Eye, ArrowLeft, Calendar } from 'lucide-react';
import { Meeting, CreateMeetingDto, Client, MeetingType } from '../types';

const API_BASE = 'http://localhost:5000/api';

const meetingApi = {
  getAll: async (): Promise<Meeting[]> => {
    const response = await fetch(`${API_BASE}/meetings`);
    if (!response.ok) throw new Error('Failed to fetch meetings');
    return response.json();
  },
  
  create: async (meeting: CreateMeetingDto): Promise<Meeting> => {
    const response = await fetch(`${API_BASE}/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(meeting),
    });
    if (!response.ok) throw new Error('Failed to create meeting');
    return response.json();
  },
  
  update: async (id: number, meeting: CreateMeetingDto): Promise<void> => {
    const response = await fetch(`${API_BASE}/meetings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(meeting),
    });
    if (!response.ok) throw new Error('Failed to update meeting');
  },
  
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE}/meetings/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete meeting');
  },
};

const clientApi = {
  getAll: async (): Promise<Client[]> => {
    const response = await fetch(`${API_BASE}/clients`);
    if (!response.ok) throw new Error('Failed to fetch clients');
    return response.json();
  },
};

const lookupApi = {
  getMeetingTypes: async (): Promise<MeetingType[]> => {
    const response = await fetch(`${API_BASE}/lookup/meeting-types`);
    if (!response.ok) throw new Error('Failed to fetch meeting types');
    return response.json();
  },
};

const Meetings: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [viewingMeeting, setViewingMeeting] = useState<Meeting | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  
  const queryClient = useQueryClient();

  const { data: meetings = [], isLoading } = useQuery({
    queryKey: ['meetings'],
    queryFn: meetingApi.getAll,
  });

  const { data: clients = [] } = useQuery({
    queryKey: ['clients'],
    queryFn: clientApi.getAll,
  });

  const { data: meetingTypes = [] } = useQuery({
    queryKey: ['meetingTypes'],
    queryFn: lookupApi.getMeetingTypes,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateMeetingDto>();

  const resetForm = () => {
    reset({
      title: '',
      description: '',
      meetingDate: '',
      meetingTime: '',
      duration: 60,
      location: '',
      clientId: 0,
      meetingTypeId: 0,
      status: 'Scheduled',
      notes: '',
    });
  };

  const createMutation = useMutation({
    mutationFn: meetingApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
      setShowForm(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreateMeetingDto }) =>
      meetingApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
      setShowForm(false);
      setEditingMeeting(null);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: meetingApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
    },
  });

  const onSubmit = (data: CreateMeetingDto) => {
    // Combine date and time into ISO string
    const meetingDateTime = new Date(`${data.meetingDate}T${data.meetingTime}`);
    const meetingData = {
      ...data,
      meetingDate: meetingDateTime.toISOString(),
    };
    
    if (editingMeeting) {
      updateMutation.mutate({ id: editingMeeting.meetingId, data: meetingData });
    } else {
      createMutation.mutate(meetingData);
    }
  };

  const handleView = (meeting: Meeting) => {
    setViewingMeeting(meeting);
  };

  const handleEdit = (meeting: Meeting) => {
    setEditingMeeting(meeting);
    const meetingDateTime = new Date(meeting.meetingDate);
    const timeString = meetingDateTime.toTimeString().slice(0, 5); // HH:MM format
    reset({
      title: meeting.title || '',
      description: meeting.description || '',
      meetingDate: meeting.meetingDate.split('T')[0],
      meetingTime: timeString,
      duration: meeting.duration,
      location: meeting.location || '',
      clientId: meeting.clientId,
      meetingTypeId: meeting.meetingTypeId,
      status: meeting.status,
      notes: meeting.notes || '',
    });
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this meeting?')) {
      deleteMutation.mutate(id);
    }
  };

  const filteredMeetings = meetings.filter((meeting) => {
    const matchesSearch = searchTerm === '' || 
      meeting.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meeting.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meeting.location?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === '' || meeting.status === statusFilter;
    const matchesType = typeFilter === '' || meeting.meetingTypeId.toString() === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // View Modal
  if (viewingMeeting) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setViewingMeeting(null)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Meetings</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Meeting Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <p className="mt-1 text-lg font-medium text-gray-900">{viewingMeeting.title}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Client</label>
              <p className="mt-1 text-sm text-gray-900">{viewingMeeting.clientName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Meeting Type</label>
              <p className="mt-1 text-sm text-gray-900">{viewingMeeting.meetingTypeName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Date & Time</label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(viewingMeeting.meetingDate).toLocaleString()}
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Duration</label>
              <p className="mt-1 text-sm text-gray-900">{viewingMeeting.duration} minutes</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <p className="mt-1 text-sm text-gray-900">{viewingMeeting.location || 'N/A'}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(viewingMeeting.status)}`}>
                {viewingMeeting.status}
              </span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Created Date</label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(viewingMeeting.createdAt).toLocaleString()}
              </p>
            </div>
            
            {viewingMeeting.description && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <div className="mt-1 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-900 whitespace-pre-wrap">{viewingMeeting.description}</p>
                </div>
              </div>
            )}
            
            {viewingMeeting.notes && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Notes</label>
                <div className="mt-1 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-900 whitespace-pre-wrap">{viewingMeeting.notes}</p>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex justify-end space-x-3 pt-6 border-t mt-6">
            <button
              onClick={() => {
                setViewingMeeting(null);
                handleEdit(viewingMeeting);
              }}
              className="btn-primary"
            >
              Edit Meeting
            </button>
            <button
              onClick={() => setViewingMeeting(null)}
              className="btn-secondary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Calendar className="h-8 w-8 text-primary-600" />
          <h1 className="text-2xl font-bold text-gray-900">Meetings</h1>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Meeting
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search meetings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="input w-full sm:w-48"
          >
            <option value="">All Types</option>
            {meetingTypes.map((type) => (
              <option key={type.meetingTypeId} value={type.meetingTypeId}>
                {type.typeName} {!type.isActive && '(Inactive)'}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input w-full sm:w-40"
          >
            <option value="">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Meeting Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            {editingMeeting ? 'Edit Meeting' : 'Schedule New Meeting'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  {...register('title', { required: 'Title is required' })}
                  className="input"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
                <select
                  {...register('clientId', { 
                    required: 'Client is required',
                    valueAsNumber: true 
                  })}
                  className="input"
                >
                  <option value="">Select Client</option>
                  {clients.map((client) => (
                    <option key={client.clientId} value={client.clientId}>
                      {client.firstName} {client.lastName}
                    </option>
                  ))}
                </select>
                {errors.clientId && (
                  <p className="mt-1 text-sm text-red-600">{errors.clientId.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Type *</label>
                <select
                  {...register('meetingTypeId', { 
                    required: 'Meeting type is required',
                    valueAsNumber: true 
                  })}
                  className="input"
                >
                  <option value="">Select Meeting Type</option>
                  {meetingTypes.map((type) => (
                    <option 
                      key={type.meetingTypeId} 
                      value={type.meetingTypeId}
                      style={!type.isActive ? { 
                        color: '#9CA3AF', 
                        fontStyle: 'italic',
                        backgroundColor: '#F3F4F6'
                      } : {}}
                    >
                      {type.typeName}{!type.isActive ? ' (Inactive)' : ''}
                    </option>
                  ))}
                </select>
                {errors.meetingTypeId && (
                  <p className="mt-1 text-sm text-red-600">{errors.meetingTypeId.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Date *</label>
                <input
                  type="date"
                  {...register('meetingDate', { required: 'Meeting date is required' })}
                  className="input"
                />
                {errors.meetingDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.meetingDate.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Time *</label>
                <input
                  type="time"
                  {...register('meetingTime', { required: 'Meeting time is required' })}
                  className="input"
                />
                {errors.meetingTime && (
                  <p className="mt-1 text-sm text-red-600">{errors.meetingTime.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                <input
                  type="number"
                  {...register('duration', { valueAsNumber: true })}
                  className="input"
                  min="15"
                  step="15"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  {...register('location')}
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  {...register('status')}
                  className="input"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  {...register('description')}
                  rows={3}
                  className="input"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  {...register('notes')}
                  rows={3}
                  className="input"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingMeeting(null);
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
                  editingMeeting ? 'Update Meeting' : 'Schedule Meeting'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Meetings Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredMeetings.map((meeting) => {
                const meetingType = meetingTypes.find(mt => mt.meetingTypeId === meeting.meetingTypeId);
                return (
                  <tr key={meeting.meetingId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{meeting.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{meeting.clientName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span 
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          meetingType && !meetingType.isActive 
                            ? 'bg-gray-200 text-gray-500' 
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {meeting.meetingTypeName}
                        {meetingType && !meetingType.isActive && ' (Inactive)'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(meeting.meetingDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{meeting.duration} min</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(meeting.status)}`}>
                        {meeting.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleView(meeting)}
                          className="text-blue-600 hover:text-blue-900"
                          title="View Meeting"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(meeting)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Edit Meeting"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(meeting.meetingId)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete Meeting"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredMeetings.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No meetings found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter || typeFilter ? 'Try adjusting your search criteria.' : 'Get started by scheduling a new meeting.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Meetings;
