import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Search, Eye, Edit, Trash2, UserPlus, UserMinus } from 'lucide-react';
import axios from 'axios';
import PermissionGuard from '../components/PermissionGuard';

interface Department {
  id: number;
  name: string;
  description: string;
  status: string;
  managers: Array<{
    id: number;
    name: string;
    position: string;
  }>;
  employeeCount: number;
  createdAt: string;
  updatedAt: string;
}

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  position: string;
  email: string;
  departmentId: number;
}

interface CreateDepartmentDto {
  name: string;
  description: string;
  status: string;
}

const Departments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);
  const [viewingDepartment, setViewingDepartment] = useState<Department | null>(null);
  const [showManagerModal, setShowManagerModal] = useState(false);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const { data: departments = [], isLoading } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/departments');
      return response.data;
    }
  });

  const { data: employees = [] } = useQuery({
    queryKey: ['employees'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/employees');
      return response.data;
    }
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CreateDepartmentDto>();

  const resetForm = () => {
    reset({
      name: '',
      description: '',
      status: 'Active',
    });
  };

  const createMutation = useMutation({
    mutationFn: async (data: CreateDepartmentDto) => {
      const response = await axios.post('http://localhost:5000/api/departments', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      setShowForm(false);
      resetForm();
    },
    onError: (error) => {
      console.error('Error creating department:', error);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: CreateDepartmentDto }) => {
      const response = await axios.put(`http://localhost:5000/api/departments/${id}`, { ...data, id });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      setShowForm(false);
      setEditingDepartment(null);
      resetForm();
    },
    onError: (error) => {
      console.error('Error updating department:', error);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`http://localhost:5000/api/departments/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      alert('Department deleted successfully!');
    },
    onError: (error) => {
      console.error('Error deleting department:', error);
      alert('Failed to delete department. Please try again.');
    },
  });

  const assignManagerMutation = useMutation({
    mutationFn: async ({ departmentId, employeeId }: { departmentId: number; employeeId: number }) => {
      const response = await axios.post(`http://localhost:5000/api/departments/${departmentId}/managers/${employeeId}`);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      setShowManagerModal(false);
      alert(`✅ Manager assigned successfully: ${data.employeeName || 'Employee'}`);
    },
    onError: (error: any) => {
      console.error('Error assigning manager:', error);
      let errorMessage = 'Failed to assign manager';
      
      if (error.response?.status === 400) {
        errorMessage = error.response.data || 'Employee must belong to the department to be assigned as manager';
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert(`❌ ${errorMessage}`);
    },
  });

  const removeManagerMutation = useMutation({
    mutationFn: async ({ departmentId, employeeId }: { departmentId: number; employeeId: number }) => {
      const response = await axios.delete(`http://localhost:5000/api/departments/${departmentId}/managers/${employeeId}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      alert('Manager removed successfully');
    },
    onError: (error: any) => {
      console.error('Error removing manager:', error);
      const errorMessage = error.response?.data?.error || error.response?.data?.message || 'Failed to remove manager';
      alert(errorMessage);
    },
  });

  const onSubmit = (data: CreateDepartmentDto) => {
    if (editingDepartment) {
      updateMutation.mutate({ id: editingDepartment.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (department: Department) => {
    setEditingDepartment(department);
    setShowForm(true);
    setValue('name', department.name);
    setValue('description', department.description);
    setValue('status', department.status);
  };

  const handleAssignManager = (departmentId: number) => {
    setSelectedDepartmentId(departmentId);
    setShowManagerModal(true);
  };

  const filteredDepartments = departments.filter((department: Department) =>
    department.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    department.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Department Management</h1>
        <PermissionGuard module="Users" action="Create">
          <button
            onClick={() => {
              setShowForm(true);
              setEditingDepartment(null);
              resetForm();
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
          >
            <Plus size={20} />
            Add Department
          </button>
        </PermissionGuard>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search departments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg w-full max-w-md"
          />
        </div>
      </div>

      {/* Department Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            {editingDepartment ? 'Edit Department' : 'Add New Department'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department Name *</label>
              <input
                {...register('name', { required: 'Department name is required' })}
                className="input"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                {...register('description')}
                rows={3}
                className="input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                {...register('status')}
                className="input"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingDepartment(null);
                  resetForm();
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  editingDepartment ? 'Update Department' : 'Create Department'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Departments Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Managers</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employees</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredDepartments.map((department: Department) => (
              <tr key={department.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{department.name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">{department.description}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {department.managers && department.managers.length > 0 ? (
                      <div className="space-y-1">
                        {department.managers.map((manager, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span>{manager.name}</span>
                            <button
                              onClick={() => removeManagerMutation.mutate({ 
                                departmentId: department.id, 
                                employeeId: manager.id 
                              })}
                              className="text-red-600 hover:text-red-900 ml-2"
                              title="Remove Manager"
                            >
                              <UserMinus size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-500">No managers assigned</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{department.employeeCount || 0}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    department.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {department.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAssignManager(department.id)}
                      className="text-green-600 hover:text-green-900"
                      title="Assign Manager"
                    >
                      <UserPlus size={16} />
                    </button>
                    <PermissionGuard module="Users" action="Read">
                      <button
                        onClick={() => setViewingDepartment(department)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Department"
                      >
                        <Eye size={16} />
                      </button>
                    </PermissionGuard>
                    <PermissionGuard module="Users" action="Update">
                      <button
                        onClick={() => handleEdit(department)}
                        className="text-yellow-600 hover:text-yellow-900"
                        title="Edit Department"
                      >
                        <Edit size={16} />
                      </button>
                    </PermissionGuard>
                    <PermissionGuard module="Users" action="Delete">
                      <button
                        onClick={() => deleteMutation.mutate(department.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Department"
                      >
                        <Trash2 size={16} />
                      </button>
                    </PermissionGuard>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredDepartments.length === 0 && (
          <div className="text-center py-12">
            <h3 className="mt-2 text-sm font-medium text-gray-900">No departments found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm ? 'Try adjusting your search criteria.' : 'Get started by adding a new department.'}
            </p>
          </div>
        )}
      </div>

      {/* Assign Manager Modal */}
      {showManagerModal && selectedDepartmentId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">
              Assign Manager - {departments.find(d => d.id === selectedDepartmentId)?.name}
            </h2>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {(() => {
                const departmentEmployees = employees.filter((emp: Employee) => {
                  const dept = departments.find((d: Department) => d.id === selectedDepartmentId);
                  const belongsToDept = emp.departmentId === selectedDepartmentId;
                  const notAlreadyManager = !dept?.managers?.some(m => m.id === emp.id);
                  return belongsToDept && notAlreadyManager;
                });
                
                console.log('Department employees for assignment:', departmentEmployees);
                
                if (departmentEmployees.length === 0) {
                  return (
                    <p className="text-gray-500 text-center py-4">
                      No employees available in this department for manager assignment
                    </p>
                  );
                }
                
                return departmentEmployees.map((employee: Employee) => (
                  <button
                    key={employee.id}
                    onClick={() => {
                      console.log(`Assigning employee ${employee.id} to department ${selectedDepartmentId}`);
                      assignManagerMutation.mutate({ 
                        departmentId: selectedDepartmentId, 
                        employeeId: employee.id 
                      });
                    }}
                    className="w-full text-left p-3 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="font-medium">{employee.firstName} {employee.lastName}</div>
                    <div className="text-sm text-gray-500">{employee.position}</div>
                    <div className="text-xs text-gray-400">ID: {employee.id}, Dept: {employee.departmentId}</div>
                  </button>
                ));
              })()}
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t mt-4">
              <button
                onClick={() => {
                  setShowManagerModal(false);
                  setSelectedDepartmentId(null);
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Department Modal */}
      {viewingDepartment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Department Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="mt-1 text-sm text-gray-900">{viewingDepartment.name}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  viewingDepartment.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {viewingDepartment.status}
                </span>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <p className="mt-1 text-sm text-gray-900">{viewingDepartment.description || 'No description provided'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Total Employees</label>
                <p className="mt-1 text-sm text-gray-900">{viewingDepartment.employeeCount}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Created Date</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(viewingDepartment.createdAt).toLocaleDateString()}
                </p>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Managers</label>
                <div className="mt-1">
                  {viewingDepartment.managers && viewingDepartment.managers.length > 0 ? (
                    <div className="space-y-2">
                      {viewingDepartment.managers.map((manager, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{manager.name}</p>
                            <p className="text-xs text-gray-500">{manager.position}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No managers assigned</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-6 border-t mt-6">
              <button
                onClick={() => {
                  setViewingDepartment(null);
                  handleEdit(viewingDepartment);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Edit Department
              </button>
              <button
                onClick={() => setViewingDepartment(null)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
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

export default Departments;
