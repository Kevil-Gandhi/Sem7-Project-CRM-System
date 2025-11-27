import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Database, Users, Key, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const DataMigration: React.FC = () => {
  const [migrationResult, setMigrationResult] = useState<any>(null);
  const { hasRole } = useAuth();

  const { data: existingData, refetch } = useQuery({
    queryKey: ['existing-data'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/datamigration/existing-data');
      return response.data;
    }
  });

  const migrationMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.post('http://localhost:5000/api/datamigration/create-employee-accounts');
      return response.data;
    },
    onSuccess: (data) => {
      setMigrationResult(data);
      refetch();
    }
  });

  const departmentFixMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.post('http://localhost:5000/api/datamigration/fix-employee-departments');
      return response.data;
    },
    onSuccess: (data) => {
      setMigrationResult(data);
      refetch();
    }
  });

  if (!hasRole('Admin')) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <span className="text-red-700">Access Denied: Admin role required</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Database className="h-8 w-8 text-blue-600" />
        <h1 className="text-2xl font-bold">Data Migration</h1>
      </div>

      {/* Current Data Overview */}
      {existingData && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-6 w-6 text-blue-500" />
              <h3 className="font-semibold">Employees</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900">{existingData.employees?.length || 0}</p>
            <p className="text-sm text-gray-600">Total employees in system</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center gap-3 mb-4">
              <Key className="h-6 w-6 text-green-500" />
              <h3 className="font-semibold">User Accounts</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900">{existingData.users?.length || 0}</p>
            <p className="text-sm text-gray-600">Existing user accounts</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="h-6 w-6 text-purple-500" />
              <h3 className="font-semibold">Roles</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900">{existingData.roles?.length || 0}</p>
            <p className="text-sm text-gray-600">Available roles</p>
          </div>
        </div>
      )}

      {/* Migration Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Fix Employee-Department Mapping</h3>
          <p className="text-gray-600 mb-4">
            This will assign employees to appropriate departments based on their position.
          </p>
          
          <button
            onClick={() => departmentFixMutation.mutate()}
            disabled={departmentFixMutation.isPending}
            className="bg-green-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2"
          >
            {departmentFixMutation.isPending ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <Database className="h-4 w-4" />
            )}
            {departmentFixMutation.isPending ? 'Fixing Departments...' : 'Fix Department Mapping'}
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Create Employee Login Accounts</h3>
          <p className="text-gray-600 mb-4">
            This will create user accounts for all employees who don't have login credentials yet.
            Default password will be "Employee@123" for all new accounts.
          </p>
          
          <button
            onClick={() => migrationMutation.mutate()}
            disabled={migrationMutation.isPending}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2"
          >
            {migrationMutation.isPending ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <Key className="h-4 w-4" />
            )}
            {migrationMutation.isPending ? 'Creating Accounts...' : 'Create Employee Accounts'}
          </button>
        </div>
      </div>

      {/* Migration Results */}
      {migrationResult && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-4">Migration Complete!</h3>
          <p className="text-green-700 mb-4">{migrationResult.message}</p>
          
          {migrationResult.accounts?.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium text-green-800">Created Accounts:</h4>
              <div className="bg-white rounded border max-h-60 overflow-y-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left">Name</th>
                      <th className="px-3 py-2 text-left">Email</th>
                      <th className="px-3 py-2 text-left">Role</th>
                      <th className="px-3 py-2 text-left">Password</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {migrationResult.accounts.map((account: any, index: number) => (
                      <tr key={index}>
                        <td className="px-3 py-2">{account.name}</td>
                        <td className="px-3 py-2">{account.email}</td>
                        <td className="px-3 py-2">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                            {account.role}
                          </span>
                        </td>
                        <td className="px-3 py-2 font-mono text-xs">{account.defaultPassword}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Existing Employees */}
      {existingData?.employees && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Current Employees</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left">Name</th>
                  <th className="px-3 py-2 text-left">Email</th>
                  <th className="px-3 py-2 text-left">Position</th>
                  <th className="px-3 py-2 text-left">Department</th>
                  <th className="px-3 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {existingData.employees.map((emp: any) => (
                  <tr key={emp.employeeId}>
                    <td className="px-3 py-2">{emp.firstName} {emp.lastName}</td>
                    <td className="px-3 py-2">{emp.email}</td>
                    <td className="px-3 py-2">{emp.position}</td>
                    <td className="px-3 py-2">{emp.department}</td>
                    <td className="px-3 py-2">
                      <span className={`px-2 py-1 rounded text-xs ${
                        emp.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Login Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-4">Employee Login Instructions</h3>
        <div className="space-y-2 text-blue-700">
          <p>• Employees can login using their email address</p>
          <p>• Default password for new accounts: <code className="bg-blue-100 px-2 py-1 rounded">Employee@123</code></p>
          <p>• Admin login: <code className="bg-blue-100 px-2 py-1 rounded">admin@crm.com / Admin@123</code></p>
          <p>• Roles are automatically assigned based on employee position</p>
          <p>• Employees will have permissions based on their assigned roles</p>
        </div>
      </div>
    </div>
  );
};

export default DataMigration;
