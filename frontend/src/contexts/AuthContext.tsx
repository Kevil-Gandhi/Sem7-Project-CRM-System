import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

interface Permission {
  module: string;
  action: string;
  name: string;
}

interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  roles: string[];
  permissions: Permission[];
}

interface AuthContextType {
  user: User | null;
  login: (userData: any) => void;
  logout: () => void;
  hasPermission: (module: string, action: string) => boolean;
  hasRole: (role: string) => boolean;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setIsLoading(false);
  }, []);

  const login = (loginResponse: any) => {
    const { token, user: userData } = loginResponse;
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    setUser(userData);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  const hasPermission = (module: string, action: string): boolean => {
    if (!user) return false;
    
    // Admin has all permissions
    if (user.role === 'Admin' || user.roles?.includes('Admin')) return true;
    
    return user.permissions?.some(p => 
      p.module.toLowerCase() === module.toLowerCase() && 
      p.action.toLowerCase() === action.toLowerCase()
    ) || false;
  };

  const hasRole = (role: string): boolean => {
    if (!user) return false;
    return user.role === role || user.roles?.includes(role) || false;
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      hasPermission,
      hasRole,
      isLoading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
