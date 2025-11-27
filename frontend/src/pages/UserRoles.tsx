import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Shield, Users, Settings, Plus, Edit, Trash2, X, Eye } from 'lucide-react';
import axios from 'axios';
import PermissionGuard from '../components/PermissionGuard';

interface Role {
  id: number;
  name: string;
  description: string;
  rolePermissions: { permission: { id: number; name: string; module: string; action: string } }[];
}

interface Permission {
  id: number;
  name: string;
  module: string;
  action: string;
  description: string;
}

interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  userRoles: { role: { id: number; name: string } }[];
}

interface CreateRoleDto {
  name: string;
  description: string;
  permissionIds: number[];
}

const UserRoles: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roles' | 'users' | 'permissions'>('roles');
  const [showCreateRole, setShowCreateRole] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [viewingRole, setViewingRole] = useState<Role | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);
  const queryClient = useQueryClient();

  const { data: roles = [] } = useQuery({
    queryKey: ['roles'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/roles');
      return response.data;
    }
  });

  const { data: permissions = [] } = useQuery({
    queryKey: ['permissions'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/roles/permissions');
      return response.data;
    }
  });

  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/users');
      return response.data;
    }
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CreateRoleDto>();

  const resetForm = () => {
    reset({
      name: '',
      description: '',
      permissionIds: [],
    });
    setSelectedPermissions([]);
  };

  const createRoleMutation = useMutation({
    mutationFn: async (data: CreateRoleDto) => {
      const response = await axios.post('http://localhost:5000/api/roles', {
        Name: data.name,
        Description: data.description,
        PermissionIds: selectedPermissions
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['roles'] });
      setShowCreateRole(false);
      resetForm();
    },
    onError: (error) => {
      console.error('Error creating role:', error);
    },
  });

  const updateRoleMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: CreateRoleDto }) => {
      // First update role details (name, description)
      await axios.put(`http://localhost:5000/api/roles/${id}`, {
        name: data.name,
        description: data.description
      });
      
      // Then update permissions
      await axios.put(`http://localhost:5000/api/roles/${id}/permissions`, {
        PermissionIds: selectedPermissions
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['roles'] });
      setShowCreateRole(false);
      setEditingRole(null);
      resetForm();
    },
    onError: (error) => {
      console.error('Error updating role:', error);
    },
  });

  const deleteRoleMutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`http://localhost:5000/api/roles/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['roles'] });
    },
    onError: (error) => {
      console.error('Error deleting role:', error);
    },
  });

  const assignRoleMutation = useMutation({
    mutationFn: async ({ userId, roleId }: { userId: number; roleId: number }) => {
      await axios.post(`http://localhost:5000/api/roles/assign-user`, {
        UserId: userId,
        RoleId: roleId
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error) => {
      console.error('Error assigning role:', error);
    },
  });

  const removeRoleMutation = useMutation({
    mutationFn: async ({ userId, roleId }: { userId: number; roleId: number }) => {
      await axios.delete(`http://localhost:5000/api/roles/remove-user`, {
        data: {
          UserId: userId,
          RoleId: roleId
        }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error) => {
      console.error('Error removing role:', error);
    },
  });

  const onSubmit = (data: CreateRoleDto) => {
    if (editingRole) {
      updateRoleMutation.mutate({ id: editingRole.id, data });
    } else {
      createRoleMutation.mutate(data);
    }
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setShowCreateRole(true);
    setValue('name', role.name);
    setValue('description', role.description);
    const rolePermissionIds = role.rolePermissions.map(rp => rp.permission.id);
    setSelectedPermissions(rolePermissionIds);
  };

  const handlePermissionToggle = (permissionId: number) => {
    setSelectedPermissions(prev => 
      prev.includes(permissionId) 
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const groupedPermissions = permissions.reduce((acc: any, permission: Permission) => {
    if (!acc[permission.module]) {
      acc[permission.module] = [];
    }
    acc[permission.module].push(permission);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">User Roles & Permissions</h1>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('roles')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'roles'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Shield className="inline-block w-4 h-4 mr-2" />
            Roles
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'users'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Users className="inline-block w-4 h-4 mr-2" />
            Users
          </button>
          <button
            onClick={() => setActiveTab('permissions')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'permissions'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Settings className="inline-block w-4 h-4 mr-2" />
            Permissions
          </button>
        </nav>
      </div>

      {/* Roles Tab */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setShowCreateRole(true);
                setEditingRole(null);
                resetForm();
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
            >
              <Plus size={20} />
              Add Role
            </button>
          </div>

          {/* Role Form */}
          {showCreateRole && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold mb-4">
                {editingRole ? 'Edit Role' : 'Add New Role'}
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role Name *</label>
                    <input
                      {...register('name', { required: 'Role name is required' })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input
                      {...register('description')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Permissions</label>
                  <div className="space-y-4 max-h-60 overflow-y-auto border rounded-lg p-4">
                    {Object.entries(groupedPermissions).map(([module, modulePermissions]: [string, any]) => (
                      <div key={module}>
                        <h4 className="font-medium text-gray-900 mb-2">{module}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          {modulePermissions.map((permission: Permission) => (
                            <label key={permission.id} className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={selectedPermissions.includes(permission.id)}
                                onChange={() => handlePermissionToggle(permission.id)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="text-sm text-gray-700">{permission.action}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateRole(false);
                      setEditingRole(null);
                      resetForm();
                    }}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={createRoleMutation.isPending || updateRoleMutation.isPending}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {createRoleMutation.isPending || updateRoleMutation.isPending ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      editingRole ? 'Update Role' : 'Create Role'
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Roles Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Permissions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {roles.map((role: Role) => (
                  <tr key={role.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{role.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{role.description}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {role.rolePermissions?.length || 0} permissions
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setViewingRole(role)}
                          className="text-blue-600 hover:text-blue-900"
                          title="View Role"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleEditRole(role)}
                          className="text-yellow-600 hover:text-yellow-900"
                          title="Edit Role"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => deleteRoleMutation.mutate(role.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete Role"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roles</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user: User) => (
                  <tr key={user.userId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {user.firstName} {user.lastName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {user.userRoles?.map((userRole: any) => (
                          <span
                            key={userRole.role.id}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {userRole.role.name}
                            <button
                              onClick={() => removeRoleMutation.mutate({ 
                                userId: user.userId, 
                                roleId: userRole.role.id 
                              })}
                              className="ml-1 text-blue-600 hover:text-blue-900"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            assignRoleMutation.mutate({ 
                              userId: user.userId, 
                              roleId: parseInt(e.target.value) 
                            });
                            e.target.value = '';
                          }
                        }}
                        className="text-sm border rounded px-2 py-1"
                      >
                        <option value="">Assign Role</option>
                        {roles
                          .filter((role: Role) => !user.userRoles?.some((ur: any) => ur.role.id === role.id))
                          .map((role: Role) => (
                            <option key={role.id} value={role.id}>
                              {role.name}
                            </option>
                          ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Permissions Tab */}
      {activeTab === 'permissions' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Module</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {permissions.map((permission: Permission) => (
                  <tr key={permission.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{permission.module}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{permission.action}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{permission.description}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Role Modal */}
      {viewingRole && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Role Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Role Name</label>
                <p className="mt-1 text-sm text-gray-900">{viewingRole.name}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Total Permissions</label>
                <p className="mt-1 text-sm text-gray-900">{viewingRole.rolePermissions?.length || 0}</p>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <p className="mt-1 text-sm text-gray-900">{viewingRole.description || 'No description provided'}</p>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-3">Permissions</label>
                <div className="space-y-4 max-h-60 overflow-y-auto border rounded-lg p-4">
                  {Object.entries(
                    (viewingRole.rolePermissions || []).reduce((acc: any, rp: any) => {
                      const module = rp.permission.module;
                      if (!acc[module]) acc[module] = [];
                      acc[module].push(rp.permission);
                      return acc;
                    }, {})
                  ).map(([module, modulePermissions]: [string, any]) => (
                    <div key={module}>
                      <h4 className="font-medium text-gray-900 mb-2">{module}</h4>
                      <div className="flex flex-wrap gap-2">
                        {modulePermissions.map((permission: any) => (
                          <span
                            key={permission.id}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {permission.action}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {(!viewingRole.rolePermissions || viewingRole.rolePermissions.length === 0) && (
                    <p className="text-gray-500 text-center py-4">No permissions assigned</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-6 border-t mt-6">
              <button
                onClick={() => {
                  setViewingRole(null);
                  handleEditRole(viewingRole);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Edit Role
              </button>
              <button
                onClick={() => setViewingRole(null)}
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

export default UserRoles;
