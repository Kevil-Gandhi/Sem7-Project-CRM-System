import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import PermissionGuard from './PermissionGuard';

const PermissionTest: React.FC = () => {
  const { user, hasPermission, hasRole } = useAuth();

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Permission Test Panel</h3>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-gray-700">Current User Info:</h4>
          <p className="text-sm text-gray-600">
            Name: {user?.firstName} {user?.lastName}<br/>
            Email: {user?.email}<br/>
            Role: {user?.role}<br/>
            Additional Roles: {user?.roles?.join(', ') || 'None'}<br/>
            Permissions: {user?.permissions?.length || 0}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Permission Tests:</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${hasPermission('Clients', 'Create') ? 'bg-green-500' : 'bg-red-500'}`}></span>
                Clients.Create: {hasPermission('Clients', 'Create') ? 'Yes' : 'No'}
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${hasPermission('Users', 'Create') ? 'bg-green-500' : 'bg-red-500'}`}></span>
                Users.Create: {hasPermission('Users', 'Create') ? 'Yes' : 'No'}
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${hasPermission('Meetings', 'Read') ? 'bg-green-500' : 'bg-red-500'}`}></span>
                Meetings.Read: {hasPermission('Meetings', 'Read') ? 'Yes' : 'No'}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">Role Tests:</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${hasRole('Admin') ? 'bg-green-500' : 'bg-red-500'}`}></span>
                Admin: {hasRole('Admin') ? 'Yes' : 'No'}
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${hasRole('Manager') ? 'bg-green-500' : 'bg-red-500'}`}></span>
                Manager: {hasRole('Manager') ? 'Yes' : 'No'}
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${hasRole('Employee') ? 'bg-green-500' : 'bg-red-500'}`}></span>
                Employee: {hasRole('Employee') ? 'Yes' : 'No'}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-700 mb-2">Permission Guard Tests:</h4>
          <div className="space-y-2">
            <PermissionGuard 
              module="Clients" 
              action="Create"
              fallback={<span className="text-red-600 text-sm">❌ No access to create clients</span>}
            >
              <span className="text-green-600 text-sm">✅ Can create clients</span>
            </PermissionGuard>
            
            <PermissionGuard 
              role="Admin"
              fallback={<span className="text-red-600 text-sm">❌ Not an admin</span>}
            >
              <span className="text-green-600 text-sm">✅ Admin access granted</span>
            </PermissionGuard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PermissionTest;
