import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Users, Plus, Edit, Trash2, Shield, Key, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import PermissionGuard from '../components/PermissionGuard';
import axios from 'axios';

interface Role {
  id: number;
  name: string;
  description: string;
}

interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  department: { name: string };
  hireDate: string;
  status: string;
  user?: {
    userId: number;
    email: string;
    role: string;
    isActive: boolean;
  };
}

interface Department {
  id: number;
  name: string;
}

const EmployeeManagement: React.FC = () => {
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { hasPermission } = useAuth();
  const queryClient = useQueryClient();

  const [editingUser, setEditingUser] = useState<Employee | null>(null);

  const { data: employees = [] } = useQuery({
    queryKey: ['employees'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/employees');
      return response.data;
    }
  });

  const { data: departments = [] } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/departments');
      return response.data;
    }
  });

  const { data: roles = [] } = useQuery({
    queryKey: ['roles'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/roles');
      return response.data;
    }
  });

  const createEmployeeMutation = useMutation({
    mutationFn: async (employeeData: any) => {
      const response = await axios.post('http://localhost:5000/api/employees', employeeData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.refetchQueries({ queryKey: ['employees'] });
      setShowCreateUser(false);
      setSelectedEmployee(null);
    }
  });

  const createUserMutation = useMutation({
    mutationFn: async (userData: any) => {
      const userResponse = await axios.post('http://localhost:5000/api/users', {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password,
        employeeId: userData.employeeId
      });
      return userResponse.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      setShowCreateUser(false);
      setSelectedEmployee(null);
    },
    onError: (error) => {
      console.error('Failed to create user:', error);
    }
  });

  const updateUserRoleMutation = useMutation({
    mutationFn: async ({ userId, roleId }: { userId: number; roleId: number }) => {
      // Assign new role directly (backend should handle removing old roles)
      await axios.post('http://localhost:5000/api/roles/assign-user', {
        UserId: userId,
        RoleId: roleId
      });
    },
    onSuccess: () => {
      setEditingUser(null);
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    },
    onError: (error) => {
      console.error('Failed to update role:', error);
      setEditingUser(null);
    }
  });

  const handleCreateUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    createUserMutation.mutate({
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      password: formData.get('password'),
      role: formData.get('role'),
      employeeId: selectedEmployee?.employeeId
    });
  };

  const canCreate = hasPermission('Employee', 'Create');
  const canUpdate = hasPermission('Employee', 'Update');
  const canDelete = hasPermission('Employee', 'Delete');

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Employee Management</h1>
        <PermissionGuard module="Employee" action="Create">
          <button
            onClick={() => setShowCreateUser(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={20} />
            Create Employee
          </button>
        </PermissionGuard>
      </div>

      {/* Employee List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User Account</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {employees.map((employee: Employee) => (
              <tr key={employee.employeeId}>
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium">{employee.firstName} {employee.lastName}</div>
                    <div className="text-sm text-gray-500">{employee.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {employee.department?.name || 'N/A'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {employee.position}
                </td>
                <td className="px-6 py-4">
                  {employee.user ? (
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-green-700">
                        {employee.user.role}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        employee.user.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {employee.user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Key className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-500">No Account</span>
                      <PermissionGuard module="Employee" action="Create">
                        <button
                          onClick={() => {
                            setSelectedEmployee(employee);
                            setShowCreateUser(true);
                          }}
                          className="text-blue-600 hover:text-blue-800 text-xs"
                        >
                          Create
                        </button>
                      </PermissionGuard>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    employee.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {employee.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <PermissionGuard module="Employee" action="Update">
                      <button 
                        onClick={() => {
                          if (employee.user) {
                            setEditingUser(employee);
                          }
                        }}
                        className="text-blue-600 hover:text-blue-800"
                        disabled={!employee.user}
                        title={employee.user ? "Edit User Role" : "No user account"}
                      >
                        <Edit size={16} />
                      </button>
                    </PermissionGuard>
                    <PermissionGuard module="Employee" action="Delete">
                      <button className="text-red-600 hover:text-red-800">
                        <Trash2 size={16} />
                      </button>
                    </PermissionGuard>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create User Modal */}
      {false && (
        <div key="create-user-modal" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {selectedEmployee 
                ? `Create Account for ${selectedEmployee.firstName} ${selectedEmployee.lastName}`
                : 'Create New User Account'
              }
            </h2>
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  name="firstName"
                  defaultValue={selectedEmployee?.firstName || ''}
                  required
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  name="lastName"
                  defaultValue={selectedEmployee?.lastName || ''}
                  required
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  defaultValue={selectedEmployee?.email || ''}
                  required
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="w-full border rounded-lg px-3 py-2 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  name="role"
                  required
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="">Select Role</option>
                  {roles.map((role: Role) => (
                    <option key={role.id} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateUser(false);
                    setSelectedEmployee(null);
                  }}
                  className="px-4 py-2 text-gray-600 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    window.location.reload();
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Role Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              Update Role for {editingUser.firstName} {editingUser.lastName}
            </h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const selectedRoleName = formData.get('role') as string;
              const selectedRole = roles.find((role: Role) => role.name === selectedRoleName);
              
              if (selectedRole && editingUser.user) {
                updateUserRoleMutation.mutate({
                  userId: editingUser.user.userId,
                  roleId: selectedRole.id
                });
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Role: <span className="font-semibold">{editingUser.user?.role}</span>
                </label>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Role
                </label>
                <select
                  name="role"
                  required
                  defaultValue={editingUser.user?.role}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="">Select Role</option>
                  {roles.map((role: Role) => (
                    <option key={role.id} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 text-gray-600 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateUserRoleMutation.isPending}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                >
                  {updateUserRoleMutation.isPending ? 'Updating...' : 'Update Role'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Permission Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">Your Permissions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          <div className={`flex items-center gap-2 ${canCreate ? 'text-green-700' : 'text-gray-500'}`}>
            <div className={`w-2 h-2 rounded-full ${canCreate ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            Create Users
          </div>
          <div className={`flex items-center gap-2 ${canUpdate ? 'text-green-700' : 'text-gray-500'}`}>
            <div className={`w-2 h-2 rounded-full ${canUpdate ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            Update Employees
          </div>
          <div className={`flex items-center gap-2 ${canDelete ? 'text-green-700' : 'text-gray-500'}`}>
            <div className={`w-2 h-2 rounded-full ${canDelete ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            Delete Employees
          </div>
          <div className={`flex items-center gap-2 ${hasPermission('Employee', 'Read') ? 'text-green-700' : 'text-gray-500'}`}>
            <div className={`w-2 h-2 rounded-full ${hasPermission('Employee', 'Read') ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            View Employees
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeManagement;
