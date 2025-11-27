import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Calendar, Clock, MapPin, User, Plus, Edit, Trash2, Eye, Search, Filter, AlertTriangle, CheckCircle } from 'lucide-react';
import axios from 'axios';

// Helper functions for date/time formatting
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString();
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

interface Meeting {
  meetingId: number;
  title: string;
  description?: string;
  meetingDate: string;
  duration: number;
  location?: string;
  clientId: number;
  meetingTypeId: number;
  status: string;
  notes?: string;
  createdAt: string;
}

interface CreateMeetingDto {
  title: string;
  description?: string;
  meetingDate: string;
  meetingTime: string;
  duration: number;
  location?: string;
  clientId: number;
  meetingTypeId: number;
  status?: string;
  notes?: string;
}

interface ScheduleItem {
  meetingId: number;
  title: string;
  startTime: string;
  endTime: string;
  duration: number;
  clientName: string;
  meetingType: string;
  location?: string;
  status: string;
}

interface ConflictItem {
  meetingId: number;
  title: string;
  startTime: string;
  endTime: string;
  clientName: string;
}

const Meetings: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [viewingMeeting, setViewingMeeting] = useState<Meeting | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [daySchedule, setDaySchedule] = useState<ScheduleItem[]>([]);
  const [conflicts, setConflicts] = useState<ConflictItem[]>([]);
  const [validationError, setValidationError] = useState('');
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateMeetingDto>();

  const watchedDate = watch('meetingDate');
  const watchedTime = watch('meetingTime');
  const watchedDuration = watch('duration');

  // Fetch meetings
  const { data: meetings = [], isLoading } = useQuery({
    queryKey: ['meetings'],
    queryFn: async () => {
      const response = await axios.get('/api/meetings');
      return response.data;
    },
  });

  // Fetch clients for dropdown
  const { data: clients = [] } = useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const response = await axios.get('/api/clients');
      return response.data;
    },
  });

  // Fetch meeting types
  const { data: meetingTypes = [] } = useQuery({
    queryKey: ['meetingTypes'],
    queryFn: async () => {
      const response = await axios.get('/api/lookup/meeting-types');
      return response.data;
    },
  });

  // Create meeting mutation
  const createMutation = useMutation({
    mutationFn: async (data: CreateMeetingDto) => {
      console.log('🚀 Meeting form data:', data);
      
      // Validate required fields
      if (!data.title || !data.meetingDate || !data.meetingTime || !data.duration || !data.clientId || !data.meetingTypeId) {
        console.error('❌ Missing required fields:', {
          title: !!data.title,
          meetingDate: !!data.meetingDate,
          meetingTime: !!data.meetingTime,
          duration: !!data.duration,
          clientId: !!data.clientId,
          meetingTypeId: !!data.meetingTypeId
        });
        throw new Error('Missing required fields');
      }
      
      // Parse and validate IDs
      const clientId = parseInt(data.clientId.toString());
      const meetingTypeId = parseInt(data.meetingTypeId.toString());
      const duration = parseInt(data.duration.toString());
      
      if (isNaN(clientId) || clientId <= 0) {
        throw new Error('Invalid client selected');
      }
      if (isNaN(meetingTypeId) || meetingTypeId <= 0) {
        throw new Error('Invalid meeting type selected');
      }
      if (isNaN(duration) || duration <= 0) {
        throw new Error('Invalid duration');
      }
      
      const meetingDateTime = new Date(`${data.meetingDate}T${data.meetingTime}`);
      if (isNaN(meetingDateTime.getTime())) {
        throw new Error('Invalid date/time');
      }
      
      const meetingData = {
        title: data.title.trim(),
        description: data.description?.trim() || '',
        meetingDate: meetingDateTime.toISOString(),
        duration: duration,
        location: data.location?.trim() || null,
        clientId: clientId,
        meetingTypeId: meetingTypeId,
        status: data.status || 'Scheduled',
        notes: data.notes?.trim() || null,
      };
      
      console.log('📤 Sending meeting data:', meetingData);
      console.log('🔢 Validated values:', {
        clientId: `${clientId} (${typeof clientId})`,
        meetingTypeId: `${meetingTypeId} (${typeof meetingTypeId})`,
        duration: `${duration} (${typeof duration})`,
        meetingDate: meetingData.meetingDate
      });
      
      try {
        const response = await axios.post('/api/meetings', meetingData);
        console.log('✅ Meeting created successfully:', response.data);
        return response.data;
      } catch (error: any) {
        console.error('❌ Meeting creation failed:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          message: error.message,
          sentData: meetingData
        });
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
      setShowForm(false);
      setEditingMeeting(null);
      reset();
      setValidationError('');
      setConflicts([]);
    },
    onError: (error: any) => {
      if (error.response?.data?.error) {
        setValidationError(error.response.data.error);
        if (error.response.data.conflicts) {
          setConflicts(error.response.data.conflicts);
        }
      } else if (error.response?.status === 500) {
        setValidationError('Server error occurred. Please check if all required fields are filled correctly.');
      } else if (error.message) {
        setValidationError(`Error: ${error.message}`);
      } else {
        setValidationError('Failed to create meeting. Please try again.');
      }
    },
  });

  // Update meeting mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: CreateMeetingDto }) => {
      const meetingDateTime = new Date(`${data.meetingDate}T${data.meetingTime}`);
      const meetingData = {
        title: data.title,
        description: data.description,
        meetingDate: meetingDateTime.toISOString(),
        duration: parseInt(data.duration.toString()),
        location: data.location,
        clientId: parseInt(data.clientId.toString()),
        meetingTypeId: parseInt(data.meetingTypeId.toString()),
        status: data.status || 'Scheduled',
        notes: data.notes,
      };
      
      const response = await axios.put(`/api/meetings/${id}`, meetingData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
      setShowForm(false);
      setEditingMeeting(null);
      reset();
      setValidationError('');
      setConflicts([]);
    },
    onError: (error: any) => {
      if (error.response?.data?.error) {
        setValidationError(error.response.data.error);
        if (error.response.data.conflicts) {
          setConflicts(error.response.data.conflicts);
        }
      } else {
        setValidationError('Failed to update meeting. Please try again.');
      }
    },
  });

  // Delete meeting mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`/api/meetings/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
    },
  });

  // Fetch day schedule when date changes
  useEffect(() => {
    if (watchedDate) {
      fetchDaySchedule(watchedDate);
    }
  }, [watchedDate]);

  // Check for conflicts when date, time, or duration changes
  useEffect(() => {
    if (watchedDate && watchedTime && watchedDuration) {
      checkConflicts();
    }
  }, [watchedDate, watchedTime, watchedDuration]);

  const fetchDaySchedule = async (date: string) => {
    try {
      const response = await axios.get(`/api/meetings/by-date/${date}`);
      setDaySchedule(response.data);
    } catch (error) {
      console.error('Error fetching day schedule:', error);
      setDaySchedule([]);
    }
  };

  const checkConflicts = async () => {
    if (!watchedDate || !watchedTime || !watchedDuration) return;
    
    try {
      const meetingDateTime = new Date(`${watchedDate}T${watchedTime}`);
      const response = await axios.post('/api/meetings/check-conflict', {
        meetingId: editingMeeting?.meetingId,
        meetingDate: meetingDateTime.toISOString(),
        duration: parseInt(watchedDuration.toString())
      });
      
      if (response.data.hasConflict) {
        setConflicts(response.data.conflicts);
        setValidationError('Meeting time conflicts with existing meetings');
      } else {
        setConflicts([]);
        setValidationError('');
      }
    } catch (error) {
      console.error('Error checking conflicts:', error);
    }
  };

  const onSubmit = (data: CreateMeetingDto) => {
    // Validate date is not in the past
    const meetingDateTime = new Date(`${data.meetingDate}T${data.meetingTime}`);
    if (meetingDateTime <= new Date()) {
      setValidationError('Meeting cannot be scheduled in the past');
      return;
    }

    if (conflicts.length > 0) {
      setValidationError('Please resolve schedule conflicts before saving');
      return;
    }

    if (editingMeeting) {
      updateMutation.mutate({ id: editingMeeting.meetingId, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (meeting: Meeting) => {
    setEditingMeeting(meeting);
    const meetingDate = new Date(meeting.meetingDate);
    const dateStr = meetingDate.toISOString().split('T')[0];
    const timeStr = meetingDate.toISOString().split('T')[1].slice(0, 5);
    
    setValue('title', meeting.title);
    setValue('description', meeting.description || '');
    setValue('meetingDate', dateStr);
    setValue('meetingTime', timeStr);
    setValue('duration', meeting.duration);
    setValue('location', meeting.location || '');
    setValue('clientId', meeting.clientId);
    setValue('meetingTypeId', meeting.meetingTypeId || (meetingTypes.length > 0 ? meetingTypes[0].meetingTypeId : ''));
    setValue('status', meeting.status);
    setValue('notes', meeting.notes || '');
    
    setShowForm(true);
  };

  const handleView = (meeting: Meeting) => {
    setViewingMeeting(meeting);
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'in progress': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredMeetings = meetings.filter((meeting: Meeting) => {
    const client = clients.find((c: any) => c.id === meeting.clientId || c.clientId === meeting.clientId);
    const clientName = client ? `${client.firstName} ${client.lastName}` : '';
    
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         meeting.location?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === '' || meeting.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Meeting Management</h1>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingMeeting(null);
            reset();
            // Set default meeting type
            if (meetingTypes.length > 0) {
              setValue('meetingTypeId', meetingTypes[0].meetingTypeId);
            }
            setValidationError('');
            setConflicts([]);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} />
          Schedule Meeting
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search meetings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg w-full"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="In Progress">In Progress</option>
          </select>
          <button
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('');
            }}
            className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Meeting Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            {editingMeeting ? 'Edit Meeting' : 'Schedule New Meeting'}
          </h2>
          
          {/* Validation Error Display */}
          {validationError && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded flex items-center gap-2">
              <AlertTriangle size={20} />
              {validationError}
            </div>
          )}

          {/* Conflicts Display */}
          {conflicts.length > 0 && (
            <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={20} />
                <strong>Schedule Conflicts Detected:</strong>
              </div>
              {conflicts.map((conflict, index) => (
                <div key={index} className="text-sm ml-6">
                  • {conflict.title} with {conflict.clientName} ({formatTime(conflict.startTime)} - {formatTime(conflict.endTime)})
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  {...register('title', { required: 'Title is required' })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Meeting title"
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input
                  type="date"
                  {...register('meetingDate', { required: 'Date is required' })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full border rounded-lg px-3 py-2"
                />
                {errors.meetingDate && <p className="text-red-500 text-sm mt-1">{errors.meetingDate.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                <input
                  type="time"
                  {...register('meetingTime', { required: 'Time is required' })}
                  className="w-full border rounded-lg px-3 py-2"
                />
                {errors.meetingTime && <p className="text-red-500 text-sm mt-1">{errors.meetingTime.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes) *</label>
                <input
                  type="number"
                  {...register('duration', { required: 'Duration is required', min: 15, max: 480 })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="60"
                  min="15"
                  max="480"
                />
                {errors.duration && <p className="text-red-500 text-sm mt-1">{errors.duration.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
                <select
                  {...register('clientId', { required: 'Client is required' })}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="">Select a client</option>
                  {clients.map((client: any) => (
                    <option key={client.id || client.clientId} value={client.id || client.clientId}>
                      {client.firstName} {client.lastName}
                    </option>
                  ))}
                </select>
                {errors.clientId && <p className="text-red-500 text-sm mt-1">{errors.clientId.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Type *</label>
                <select
                  {...register('meetingTypeId', { required: 'Meeting type is required' })}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="">Select meeting type</option>
                  {meetingTypes.map((type: any) => (
                    <option key={type.meetingTypeId} value={type.meetingTypeId}>
                      {type.typeName}
                    </option>
                  ))}
                </select>
                {errors.meetingTypeId && <p className="text-red-500 text-sm mt-1">{errors.meetingTypeId.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  {...register('location')}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Meeting location"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  {...register('status')}
                  className="w-full border rounded-lg px-3 py-2"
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
                  className="w-full border rounded-lg px-3 py-2"
                  rows={3}
                  placeholder="Meeting description"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  {...register('notes')}
                  className="w-full border rounded-lg px-3 py-2"
                  rows={2}
                  placeholder="Meeting notes"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingMeeting(null);
                  reset();
                  setValidationError('');
                  setConflicts([]);
                }}
                className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={conflicts.length > 0}
                className={`px-4 py-2 rounded-lg ${
                  conflicts.length > 0 
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {editingMeeting ? 'Update Meeting' : 'Schedule Meeting'}
              </button>
            </div>
          </form>

          {/* Day Schedule Display */}
          {watchedDate && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-md font-semibold mb-3 flex items-center gap-2">
                <Calendar size={20} />
                Schedule for {new Date(watchedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h3>
              {daySchedule.length > 0 ? (
                <div className="space-y-2">
                  {daySchedule.map((meeting, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-medium">{meeting.meetingTime}</div>
                        <div className="text-sm text-gray-600">{meeting.title}</div>
                        <div className="text-xs text-gray-500">with {meeting.clientName}</div>
                        <div className="text-xs text-gray-400">({meeting.duration} min)</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {meeting.location && (
                          <div className="text-xs text-gray-500 flex items-center gap-1">
                            <MapPin size={12} />
                            {meeting.location}
                          </div>
                        )}
                        <div className={`px-2 py-1 text-xs rounded ${getStatusColor(meeting.status)}`}>
                          {meeting.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-gray-500 text-sm flex items-center gap-2">
                  <CheckCircle size={16} />
                  No meetings scheduled for this date
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Meetings List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Meetings ({filteredMeetings.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Meeting</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMeetings.map((meeting: Meeting) => {
                const client = clients.find((c: any) => c.id === meeting.clientId || c.clientId === meeting.clientId);
                const clientName = client ? `${client.firstName} ${client.lastName}` : 'Unknown Client';
                const meetingType = meetingTypes.find((t: any) => t.meetingTypeId === meeting.meetingTypeId);
                const meetingTypeName = meetingType ? meetingType.typeName : (meetingTypes.length > 0 ? meetingTypes[0].typeName : 'Unknown Type');
                
                return (
                  <tr key={meeting.meetingId} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{meeting.title}</div>
                        {meeting.location && (
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin size={14} />
                            {meeting.location}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="flex items-center gap-1 text-gray-900">
                          <Calendar size={14} />
                          {formatDate(meeting.meetingDate)}
                        </div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <Clock size={14} />
                          {formatTime(meeting.meetingDate)} ({meeting.duration} min)
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        <span className="text-sm text-gray-900">{clientName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900">{meetingTypeName}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(meeting.status)}`}>
                        {meeting.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleView(meeting)}
                          className="text-blue-600 hover:text-blue-800"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleEdit(meeting)}
                          className="text-yellow-600 hover:text-yellow-800"
                          title="Edit Meeting"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => deleteMutation.mutate(meeting.meetingId)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete Meeting"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {filteredMeetings.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-600">No meetings found</p>
        </div>
      )}

      {/* Meeting Details Modal */}
      {viewingMeeting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <h2 className="text-xl font-bold mb-4">{viewingMeeting.title}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Date & Time</label>
                <p className="text-sm text-gray-900">
                  {formatDate(viewingMeeting.meetingDate)} at {formatTime(viewingMeeting.meetingDate)}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Duration</label>
                <p className="text-sm text-gray-900">{viewingMeeting.duration} minutes</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Client</label>
                <p className="text-sm text-gray-900">
                  {(() => {
                    const client = clients.find((c: any) => c.id === viewingMeeting.clientId || c.clientId === viewingMeeting.clientId);
                    return client ? `${client.firstName} ${client.lastName}` : 'Unknown Client';
                  })()}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <p className="text-sm text-gray-900">
                  {(() => {
                    const meetingType = meetingTypes.find((t: any) => t.meetingTypeId === viewingMeeting.meetingTypeId);
                    return meetingType ? meetingType.typeName : (meetingTypes.length > 0 ? meetingTypes[0].typeName : 'Unknown Type');
                  })()}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(viewingMeeting.status)}`}>
                  {viewingMeeting.status}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <p className="text-sm text-gray-900">{viewingMeeting.location || 'Not specified'}</p>
              </div>
              {viewingMeeting.description && (
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <p className="text-sm text-gray-900">{viewingMeeting.description}</p>
                </div>
              )}
              {viewingMeeting.notes && (
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Notes</label>
                  <p className="text-sm text-gray-900">{viewingMeeting.notes}</p>
                </div>
              )}
            </div>
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setViewingMeeting(null)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Meetings;
