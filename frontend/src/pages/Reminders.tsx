import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Bell, Plus, Edit, Trash2, Clock, CheckCircle, Calendar, Users, Gift, Search, Filter } from 'lucide-react';
import { clientApi, userApi } from '../services/api';

const API_BASE = 'http://localhost:5000/api';

interface Reminder {
  reminderId: number;
  title: string;
  description?: string;
  reminderDate: string;
  type: string;
  status: string;
  emailStatus: string;
  emailSentAt?: string;
  meetingId?: number;
  meetingTitle?: string;
  clientName?: string;
  assignedToUserId: number;
  assignedToUserName: string;
  createdByUserName: string;
  createdAt: string;
  isOverdue: boolean;
  daysUntilDue: number;
}

interface ReminderRequest {
  title: string;
  description?: string;
  reminderDate: string;
  type: string;
  status: string;
  meetingId?: number;
  assignedToUserId: number;
}

const reminderApi = {
  getAll: async (): Promise<Reminder[]> => {
    const response = await fetch(`${API_BASE}/reminders`);
    if (!response.ok) throw new Error('Failed to fetch reminders');
    return response.json();
  },
  
  create: async (reminder: ReminderRequest): Promise<Reminder> => {
    const response = await fetch(`${API_BASE}/reminders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reminder),
    });
    if (!response.ok) throw new Error('Failed to create reminder');
    return response.json();
  },
  
  update: async (id: number, reminder: ReminderRequest): Promise<void> => {
    const response = await fetch(`${API_BASE}/reminders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reminder),
    });
    if (!response.ok) throw new Error('Failed to update reminder');
  },
  
  complete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE}/reminders/${id}/complete`, {
      method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to complete reminder');
  },
  
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE}/reminders/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete reminder');
  },
};

const Reminders: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  const queryClient = useQueryClient();

  const { data: reminders = [], isLoading } = useQuery({
    queryKey: ['reminders'],
    queryFn: reminderApi.getAll,
  });

  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn: userApi.getAll,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReminderRequest>();

  const resetForm = () => {
    reset({
      title: '',
      description: '',
      reminderDate: '',
      type: 'General',
      status: 'Active',
      assignedToUserId: 1,
    });
  };

  const createMutation = useMutation({
    mutationFn: reminderApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      setShowForm(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: ReminderRequest }) =>
      reminderApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      setShowForm(false);
      setEditingReminder(null);
      resetForm();
    },
  });

  const completeMutation = useMutation({
    mutationFn: reminderApi.complete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: reminderApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
    },
  });

  const onSubmit = (data: ReminderRequest) => {
    if (editingReminder) {
      updateMutation.mutate({ id: editingReminder.reminderId, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (reminder: Reminder) => {
    setEditingReminder(reminder);
    reset({
      title: reminder.title,
      description: reminder.description || '',
      reminderDate: reminder.reminderDate.split('T')[0],
      type: reminder.type,
      status: reminder.status,
      assignedToUserId: reminder.assignedToUserId,
    });
    setShowForm(true);
  };

  const filteredReminders = reminders.filter((reminder) => {
    const matchesSearch = !searchTerm || 
      reminder.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reminder.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reminder.assignedToUserName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !filterType || reminder.type === filterType;
    const matchesStatus = !filterStatus || reminder.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Meeting': return <Calendar className="h-4 w-4 text-blue-500" />;
      case 'Birthday': return <Gift className="h-4 w-4 text-pink-500" />;
      case 'Follow-up': return <Users className="h-4 w-4 text-green-500" />;
      case 'Task': return <CheckCircle className="h-4 w-4 text-purple-500" />;
      default: return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string, isOverdue: boolean) => {
    if (isOverdue) return 'bg-red-100 text-red-700 border-red-200';
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'Active': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Bell className="h-8 w-8 text-blue-600" />
            Reminders
          </h1>
          <p className="text-gray-600 mt-1">Manage your tasks and notifications</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingReminder(null);
            resetForm();
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus className="h-5 w-5" />
          Add Reminder
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search reminders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
        
        {showFilters && (
          <div className="mt-4 pt-4 border-t flex gap-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Types</option>
              <option value="General">General</option>
              <option value="Meeting">Meeting</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Birthday">Birthday</option>
              <option value="Task">Task</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        )}
      </div>

      {/* Reminder Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">
            {editingReminder ? 'Edit Reminder' : 'Create New Reminder'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  {...register('title', { required: 'Title is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  {...register('description')}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Date *</label>
                <input
                  type="datetime-local"
                  {...register('reminderDate', { required: 'Reminder date is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.reminderDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.reminderDate.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select {...register('type')} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="General">General</option>
                  <option value="Meeting">Meeting</option>
                  <option value="Follow-up">Follow-up</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Task">Task</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To *</label>
                <select
                  {...register('assignedToUserId', { 
                    required: 'Assigned user is required',
                    valueAsNumber: true 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select User</option>
                  {users.map((user) => (
                    <option key={user.userId} value={user.userId}>
                      {user.firstName} {user.lastName}
                    </option>
                  ))}
                </select>
                {errors.assignedToUserId && (
                  <p className="mt-1 text-sm text-red-600">{errors.assignedToUserId.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select {...register('status')} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingReminder(null);
                  resetForm();
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  editingReminder ? 'Update' : 'Create'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reminders List */}
      <div className="space-y-4">
        {filteredReminders.map((reminder) => (
          <div key={reminder.reminderId} className={`bg-white rounded-lg shadow-sm border transition-all hover:shadow-md ${reminder.isOverdue ? 'border-l-4 border-l-red-500' : ''}`}>
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  {getTypeIcon(reminder.type)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">{reminder.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(reminder.status, reminder.isOverdue)}`}>
                        {reminder.isOverdue ? 'Overdue' : reminder.status}
                      </span>
                    </div>
                    {reminder.description && (
                      <p className="text-gray-600 mb-3 line-clamp-2">{reminder.description}</p>
                    )}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {new Date(reminder.reminderDate).toLocaleDateString()} at {new Date(reminder.reminderDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                      <span>Assigned to: {reminder.assignedToUserName}</span>
                      {reminder.daysUntilDue >= 0 && (
                        <span className={`font-medium ${reminder.daysUntilDue <= 1 ? 'text-red-600' : 'text-blue-600'}`}>
                          {reminder.daysUntilDue === 0 ? 'Due today' : `${reminder.daysUntilDue} days left`}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  {reminder.status === 'Active' && (
                    <button
                      onClick={() => completeMutation.mutate(reminder.reminderId)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      title="Mark as Complete"
                    >
                      <CheckCircle className="h-5 w-5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleEdit(reminder)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this reminder?')) {
                        deleteMutation.mutate(reminder.reminderId);
                      }
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filteredReminders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm border">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No reminders found</h3>
            <p className="text-gray-500">Create your first reminder to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reminders;
