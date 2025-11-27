import React from 'react';
import { useAuth } from '../contexts/AuthContext';

interface PermissionGuardProps {
  children: React.ReactNode;
  module?: string;
  action?: string;
  role?: string;
  fallback?: React.ReactNode;
}

const PermissionGuard: React.FC<PermissionGuardProps> = ({
  children,
  module,
  action,
  role,
  fallback = null
}) => {
  const { hasPermission, hasRole } = useAuth();

  let hasAccess = true;

  if (role) {
    hasAccess = hasRole(role);
  } else if (module && action) {
    hasAccess = hasPermission(module, action);
  }

  return hasAccess ? <>{children}</> : <>{fallback}</>;
};

export default PermissionGuard;
