import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Search, Edit, Trash2, Eye, ArrowLeft, Target } from 'lucide-react';
import { ActionPlan, CreateActionPlanDto, Client, User } from '../types';
import { clientApi, userApi } from '../services/api';

const API_BASE = 'http://localhost:5000/api';

const actionPlanApi = {
  getAll: async (): Promise<ActionPlan[]> => {
    const response = await fetch(`${API_BASE}/actionplans`);
    if (!response.ok) throw new Error('Failed to fetch action plans');
    return response.json();
  },
  
  create: async (actionPlan: CreateActionPlanDto): Promise<ActionPlan> => {
    const requestData = {
      title: actionPlan.title,
      description: actionPlan.description,
      clientId: actionPlan.clientId,
      assignedToUserId: actionPlan.assignedToUserId,
      dueDate: actionPlan.dueDate,
      priority: actionPlan.priority,
      status: actionPlan.status
    };
    
    const response = await fetch(`${API_BASE}/actionplans`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create action plan: ${errorText}`);
    }
    return response.json();
  },
  
  update: async (id: number, actionPlan: CreateActionPlanDto): Promise<void> => {
    const requestData = {
      title: actionPlan.title,
      description: actionPlan.description,
      clientId: actionPlan.clientId,
      assignedToUserId: actionPlan.assignedToUserId,
      dueDate: actionPlan.dueDate,
      priority: actionPlan.priority,
      status: actionPlan.status
    };
    
    const response = await fetch(`${API_BASE}/actionplans/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to update action plan: ${errorText}`);
    }
  },
  
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE}/actionplans/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete action plan');
  },
};

const ActionPlans: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingActionPlan, setEditingActionPlan] = useState<ActionPlan | null>(null);
  const [viewingActionPlan, setViewingActionPlan] = useState<ActionPlan | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  
  const queryClient = useQueryClient();

  const { data: actionPlans = [], isLoading } = useQuery({
    queryKey: ['actionPlans'],
    queryFn: actionPlanApi.getAll,
  });

  const { data: clients = [] } = useQuery({
    queryKey: ['clients'],
    queryFn: clientApi.getAll,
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
  } = useForm<CreateActionPlanDto>();

  const resetForm = () => {
    reset({
      title: '',
      description: '',
      clientId: undefined,
      assignedToUserId: undefined,
      dueDate: '',
      priority: 'Medium',
      status: 'Pending',
    });
  };

  const createMutation = useMutation({
    mutationFn: actionPlanApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['actionPlans'] });
      setShowForm(false);
      resetForm();
    },
    onError: (error) => {
      console.error('Error creating action plan:', error);
      alert('Failed to create action plan. Please try again.');
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreateActionPlanDto }) =>
      actionPlanApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['actionPlans'] });
      setShowForm(false);
      setEditingActionPlan(null);
      resetForm();
    },
    onError: (error) => {
      console.error('Error updating action plan:', error);
      alert('Failed to update action plan. Please try again.');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: actionPlanApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['actionPlans'] });
      alert('Action plan deleted successfully!');
    },
    onError: (error) => {
      console.error('Error deleting action plan:', error);
      alert('Failed to delete action plan. Please try again.');
    }
  });

  const handleDelete = (actionPlan: ActionPlan) => {
    if (confirm(`Are you sure you want to delete "${actionPlan.title}"?`)) {
      deleteMutation.mutate(actionPlan.actionId);
    }
  };

  const onSubmit = (data: CreateActionPlanDto) => {
    // Ensure numeric fields are properly converted
    const submitData = {
      ...data,
      clientId: Number(data.clientId),
      assignedToUserId: Number(data.assignedToUserId)
    };

    if (editingActionPlan) {
      updateMutation.mutate({ id: editingActionPlan.actionId, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  const handleView = (actionPlan: ActionPlan) => {
    setViewingActionPlan(actionPlan);
  };

  const handleEdit = (actionPlan: ActionPlan) => {
    setEditingActionPlan(actionPlan);
    reset({
      title: actionPlan.title,
      description: actionPlan.description || '',
      clientId: actionPlan.clientId,
      assignedToUserId: actionPlan.assignedToUserId,
      dueDate: actionPlan.dueDate.split('T')[0],
      priority: actionPlan.priority,
      status: actionPlan.status,
    });
    setShowForm(true);
  };

  const filteredActionPlans = actionPlans.filter((actionPlan) => {
    const matchesSearch = searchTerm === '' || 
      actionPlan.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      actionPlan.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      actionPlan.assignedToUserName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === '' || actionPlan.status === statusFilter;
    const matchesPriority = priorityFilter === '' || actionPlan.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // View Modal
  if (viewingActionPlan) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setViewingActionPlan(null)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Action Plans</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Action Plan Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <p className="mt-1 text-lg font-medium text-gray-900">{viewingActionPlan.title}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Client</label>
              <p className="mt-1 text-sm text-gray-900">{viewingActionPlan.clientName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Assigned To</label>
              <p className="mt-1 text-sm text-gray-900">{viewingActionPlan.assignedToUserName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Due Date</label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(viewingActionPlan.dueDate).toLocaleDateString()}
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Priority</label>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(viewingActionPlan.priority)}`}>
                {viewingActionPlan.priority}
              </span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(viewingActionPlan.status)}`}>
                {viewingActionPlan.status}
              </span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Created By</label>
              <p className="mt-1 text-sm text-gray-900">{viewingActionPlan.createdByUserName}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Created Date</label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(viewingActionPlan.createdAt).toLocaleString()}
              </p>
            </div>
            
            {viewingActionPlan.updatedAt && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Last Updated</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(viewingActionPlan.updatedAt).toLocaleString()}
                </p>
              </div>
            )}
            
            {viewingActionPlan.description && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <div className="mt-1 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-900 whitespace-pre-wrap">{viewingActionPlan.description}</p>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex justify-end space-x-3 pt-6 border-t mt-6">
            <button
              onClick={() => {
                setViewingActionPlan(null);
                handleEdit(viewingActionPlan);
              }}
              className="btn-primary"
            >
              Edit Action Plan
            </button>
            <button
              onClick={() => setViewingActionPlan(null)}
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
          <Target className="h-8 w-8 text-primary-600" />
          <h1 className="text-2xl font-bold text-gray-900">Action Plans</h1>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Action Plan
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search action plans..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input w-full sm:w-40"
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="input w-full sm:w-40"
          >
            <option value="">All Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Action Plan Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            {editingActionPlan ? 'Edit Action Plan' : 'Add New Action Plan'}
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
                    valueAsNumber: true,
                    validate: value => value > 0 || 'Please select a client'
                  })}
                  className="input"
                >
                  <option value="">Select Client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.firstName} {client.lastName}
                    </option>
                  ))}
                </select>
                {errors.clientId && (
                  <p className="mt-1 text-sm text-red-600">{errors.clientId.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To *</label>
                <select
                  {...register('assignedToUserId', { 
                    required: 'Assigned user is required',
                    valueAsNumber: true,
                    validate: value => value > 0 || 'Please select a user'
                  })}
                  className="input"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                <input
                  type="date"
                  {...register('dueDate', { required: 'Due date is required' })}
                  className="input"
                />
                {errors.dueDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.dueDate.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  {...register('priority')}
                  className="input"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  {...register('status')}
                  className="input"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  {...register('description')}
                  rows={4}
                  className="input"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingActionPlan(null);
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
                  editingActionPlan ? 'Update Action Plan' : 'Create Action Plan'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Action Plans Table */}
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
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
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
              {filteredActionPlans.map((actionPlan) => (
                <tr key={actionPlan.actionId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{actionPlan.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{actionPlan.clientName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{actionPlan.assignedToUserName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(actionPlan.dueDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(actionPlan.priority)}`}>
                      {actionPlan.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(actionPlan.status)}`}>
                      {actionPlan.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleView(actionPlan)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Action Plan"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(actionPlan)}
                        className="text-primary-600 hover:text-primary-900"
                        title="Edit Action Plan"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(actionPlan)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Action Plan"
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

        {filteredActionPlans.length === 0 && (
          <div className="text-center py-12">
            <Target className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No action plans found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter || priorityFilter ? 'Try adjusting your search criteria.' : 'Get started by adding a new action plan.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActionPlans;
