import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import axios from 'axios';
import PermissionGuard from '../components/PermissionGuard';

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  departmentId: number;
  department?: { id: number; name: string };
  managerId?: number;
  manager?: { id: number; firstName: string; lastName: string };
  salary: number;
  status: string;
  hireDate: string;
  dateOfBirth?: string;
  address: string;
}

interface Department {
  id: number;
  name: string;
}

interface DepartmentPosition {
  id: number;
  positionName: string;
  description: string;
}

interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  departmentId: number;
  managerId?: number;
  salary: number;
  status: string;
  hireDate: string;
  dateOfBirth?: string;
  address: string;
}

const Employees: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [viewEmployee, setViewEmployee] = useState<Employee | null>(null);
  const [departmentPositions, setDepartmentPositions] = useState<DepartmentPosition[]>([]);
  const queryClient = useQueryClient();

  const { data: employees = [], isLoading } = useQuery({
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

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateEmployeeDto>();

  const watchedDepartmentId = watch('departmentId');

  useEffect(() => {
    if (watchedDepartmentId) {
      fetchDepartmentPositions(watchedDepartmentId);
    }
  }, [watchedDepartmentId]);

  const fetchDepartmentPositions = async (departmentId: number) => {
    try {
      console.log('Fetching positions for department:', departmentId);
      const response = await axios.get(`http://localhost:5000/api/employees/department/${departmentId}/positions`);
      console.log('Positions response:', response.data);
      setDepartmentPositions(response.data);
    } catch (error) {
      console.error('Error fetching department positions:', error);
      setDepartmentPositions([]);
      // Fallback to hardcoded positions if API fails
      const fallbackPositions = getFallbackPositions(departmentId);
      setDepartmentPositions(fallbackPositions);
    }
  };

  const getFallbackPositions = (departmentId: number) => {
    // Get department name from departments array
    const department = departments.find(d => d.id === departmentId);
    if (!department) return [];

    switch (department.name.toLowerCase()) {
      case "sales":
        return [
          { id: 1, positionName: "Sales Manager", description: "Sales team management" },
          { id: 2, positionName: "Senior Sales Executive", description: "Senior sales role" },
          { id: 3, positionName: "Sales Executive", description: "Sales execution" },
          { id: 4, positionName: "Sales Associate", description: "Entry level sales" },
          { id: 5, positionName: "Business Development Manager", description: "Business development" },
          { id: 6, positionName: "Account Manager", description: "Client account management" }
        ];
      case "marketing":
        return [
          { id: 7, positionName: "Marketing Manager", description: "Marketing team management" },
          { id: 8, positionName: "Digital Marketing Specialist", description: "Digital marketing" },
          { id: 9, positionName: "Content Marketing Manager", description: "Content strategy" },
          { id: 10, positionName: "Marketing Executive", description: "Marketing execution" },
          { id: 11, positionName: "Brand Manager", description: "Brand management" },
          { id: 12, positionName: "Marketing Analyst", description: "Marketing analytics" }
        ];
      case "it":
        return [
          { id: 13, positionName: "IT Manager", description: "IT team management" },
          { id: 14, positionName: "Software Developer", description: "Software development" },
          { id: 15, positionName: "Senior Software Developer", description: "Senior development role" },
          { id: 16, positionName: "System Administrator", description: "System administration" },
          { id: 17, positionName: "Network Engineer", description: "Network management" },
          { id: 18, positionName: "Database Administrator", description: "Database management" },
          { id: 19, positionName: "DevOps Engineer", description: "DevOps and deployment" },
          { id: 20, positionName: "IT Support Specialist", description: "Technical support" }
        ];
      case "hr":
        return [
          { id: 21, positionName: "HR Manager", description: "Human resources management" },
          { id: 22, positionName: "HR Executive", description: "HR operations" },
          { id: 23, positionName: "Recruiter", description: "Talent acquisition" },
          { id: 24, positionName: "Training Coordinator", description: "Training and development" },
          { id: 25, positionName: "HR Business Partner", description: "Strategic HR support" },
          { id: 26, positionName: "Compensation Analyst", description: "Compensation analysis" }
        ];
      case "finance":
        return [
          { id: 27, positionName: "Finance Manager", description: "Financial management" },
          { id: 28, positionName: "Senior Accountant", description: "Senior accounting role" },
          { id: 29, positionName: "Accountant", description: "General accounting" },
          { id: 30, positionName: "Financial Analyst", description: "Financial analysis" },
          { id: 31, positionName: "Accounts Payable Specialist", description: "AP management" },
          { id: 32, positionName: "Accounts Receivable Specialist", description: "AR management" },
          { id: 33, positionName: "Tax Specialist", description: "Tax compliance" }
        ];
      case "research & development":
        return [
          { id: 34, positionName: "R&D Manager", description: "Research and development management" },
          { id: 35, positionName: "Research Scientist", description: "Scientific research" },
          { id: 36, positionName: "Product Development Manager", description: "Product development" },
          { id: 37, positionName: "Innovation Specialist", description: "Innovation and new ideas" },
          { id: 38, positionName: "Technical Researcher", description: "Technical research" },
          { id: 39, positionName: "Data Scientist", description: "Data analysis and modeling" }
        ];
      case "customer support":
        return [
          { id: 40, positionName: "Customer Support Manager", description: "Support team management" },
          { id: 41, positionName: "Senior Support Specialist", description: "Senior support role" },
          { id: 42, positionName: "Customer Support Specialist", description: "Customer support" },
          { id: 43, positionName: "Technical Support Engineer", description: "Technical support" },
          { id: 44, positionName: "Customer Success Manager", description: "Customer success" },
          { id: 45, positionName: "Support Analyst", description: "Support analytics" }
        ];
      case "legal & compliance":
        return [
          { id: 46, positionName: "Legal Manager", description: "Legal team management" },
          { id: 47, positionName: "Compliance Officer", description: "Regulatory compliance" },
          { id: 48, positionName: "Legal Counsel", description: "Legal advisory" },
          { id: 49, positionName: "Contract Specialist", description: "Contract management" },
          { id: 50, positionName: "Risk Manager", description: "Risk assessment and management" },
          { id: 51, positionName: "Paralegal", description: "Legal support" }
        ];
      case "business development":
        return [
          { id: 52, positionName: "Business Development Manager", description: "Business development management" },
          { id: 53, positionName: "Partnership Manager", description: "Strategic partnerships" },
          { id: 54, positionName: "Business Analyst", description: "Business analysis" },
          { id: 55, positionName: "Strategy Consultant", description: "Strategic consulting" },
          { id: 56, positionName: "Market Research Analyst", description: "Market research" },
          { id: 57, positionName: "Project Manager", description: "Project management" }
        ];
      default:
        return [
          { id: 58, positionName: "Manager", description: "General management" },
          { id: 59, positionName: "Executive", description: "General executive role" },
          { id: 60, positionName: "Associate", description: "Associate level position" },
          { id: 61, positionName: "Specialist", description: "Subject matter specialist" }
        ];
    }
  };

  const resetForm = () => {
    reset({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      position: '',
      departmentId: 0,
      managerId: undefined,
      salary: 0,
      status: 'Active',
      hireDate: '',
      dateOfBirth: '',
      address: '',
    });
    setDepartmentPositions([]);
  };

  const createMutation = useMutation({
    mutationFn: async (data: CreateEmployeeDto) => {
      const response = await axios.post('http://localhost:5000/api/employees', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      setShowForm(false);
      resetForm();
      alert('✅ Employee created successfully! Welcome email has been sent.');
    },
    onError: (error) => {
      console.error('Error creating employee:', error);
      alert('❌ Failed to create employee. Please try again.');
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: CreateEmployeeDto }) => {
      const response = await axios.put(`http://localhost:5000/api/employees/${id}`, { ...data, id });
      return response.status === 204 ? { success: true } : response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      setShowForm(false);
      setEditingEmployee(null);
      resetForm();
      alert('✅ Employee updated successfully!');
    },
    onError: (error) => {
      console.error('Error updating employee:', error);
      alert('❌ Failed to update employee. Please try again.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      alert('✅ Employee deleted successfully!');
    },
    onError: (error) => {
      console.error('Error deleting employee:', error);
      alert('❌ Failed to delete employee. Please try again.');
    },
  });

  const onSubmit = (data: CreateEmployeeDto) => {
    if (editingEmployee) {
      updateMutation.mutate({ id: editingEmployee.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
    setValue('firstName', employee.firstName);
    setValue('lastName', employee.lastName);
    setValue('email', employee.email);
    setValue('phone', employee.phone);
    setValue('position', employee.position);
    setValue('departmentId', employee.departmentId);
    setValue('managerId', employee.managerId);
    setValue('salary', employee.salary);
    setValue('status', employee.status);
    setValue('hireDate', employee.hireDate.split('T')[0]);
    setValue('dateOfBirth', employee.dateOfBirth?.split('T')[0] || '');
    setValue('address', employee.address || '');
  };

  const filteredEmployees = employees.filter((employee: Employee) =>
    `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Employee Management</h1>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingEmployee(null);
            resetForm();
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={20} />
          Add Employee
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg w-full max-w-md"
          />
        </div>
      </div>

      {/* Employee Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                <input
                  {...register('firstName', { required: 'First name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                <input
                  {...register('lastName', { required: 'Last name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  {...register('phone')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                <select
                  {...register('departmentId', { 
                    required: 'Department is required',
                    valueAsNumber: true 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Department</option>
                  {departments.map((dept: Department) => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
                {errors.departmentId && (
                  <p className="mt-1 text-sm text-red-600">{errors.departmentId.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                <select
                  {...register('position', { required: 'Position is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!watchedDepartmentId}
                >
                  <option value="">Select Position</option>
                  {departmentPositions.map((position) => (
                    <option key={position.id} value={position.positionName}>
                      {position.positionName}
                    </option>
                  ))}
                </select>
                {errors.position && (
                  <p className="mt-1 text-sm text-red-600">{errors.position.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Salary *</label>
                <input
                  type="number"
                  step="0.01"
                  {...register('salary', { 
                    required: 'Salary is required',
                    valueAsNumber: true,
                    min: { value: 0, message: 'Salary must be positive' }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.salary && (
                  <p className="mt-1 text-sm text-red-600">{errors.salary.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hire Date *</label>
                <input
                  type="date"
                  {...register('hireDate', { required: 'Hire date is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.hireDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.hireDate.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  {...register('dateOfBirth')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  {...register('status')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                {...register('address')}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingEmployee(null);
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
                  editingEmployee ? 'Update Employee' : 'Create Employee'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Employees Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredEmployees.map((employee: Employee) => (
              <tr key={employee.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {employee.firstName} {employee.lastName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{employee.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{employee.position}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{employee.department?.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    employee.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {employee.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setViewEmployee(employee)}
                      className="text-blue-600 hover:text-blue-900"
                      title="View Employee"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => handleEdit(employee)}
                      className="text-yellow-600 hover:text-yellow-900"
                      title="Edit Employee"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteMutation.mutate(employee.id)}
                      className="text-red-600 hover:text-red-900"
                      title="Delete Employee"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredEmployees.length === 0 && (
          <div className="text-center py-12">
            <h3 className="mt-2 text-sm font-medium text-gray-900">No employees found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm ? 'Try adjusting your search criteria.' : 'Get started by adding a new employee.'}
            </p>
          </div>
        )}
      </div>

      {/* View Employee Modal */}
      {viewEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Employee Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="mt-1 text-sm text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p className="mt-1 text-sm text-gray-900">{viewEmployee.email}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <p className="mt-1 text-sm text-gray-900">{viewEmployee.phone || 'N/A'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Position</label>
                <p className="mt-1 text-sm text-gray-900">{viewEmployee.position}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Department</label>
                <p className="mt-1 text-sm text-gray-900">{viewEmployee.department?.name}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  viewEmployee.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {viewEmployee.status}
                </span>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Hire Date</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(viewEmployee.hireDate).toLocaleDateString()}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Salary</label>
                <p className="mt-1 text-sm text-gray-900">₹{viewEmployee.salary.toLocaleString()}</p>
              </div>
              
              {viewEmployee.address && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <p className="mt-1 text-sm text-gray-900">{viewEmployee.address}</p>
                </div>
              )}
            </div>
            
            <div className="flex justify-end space-x-3 pt-6 border-t mt-6">
              <button
                onClick={() => {
                  setViewEmployee(null);
                  handleEdit(viewEmployee);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Edit Employee
              </button>
              <button
                onClick={() => setViewEmployee(null)}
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

export default Employees;
