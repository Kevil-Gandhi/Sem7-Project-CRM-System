import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { authApi } from '../services/api';
import { LoginDto } from '../types';
import { Eye, EyeOff, LogIn } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [debugInfo, setDebugInfo] = useState<string>('');
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>();

  const loginMutation = useMutation({
    mutationFn: async (data: LoginDto) => {
      setDebugInfo('Attempting login...');
      console.log('Login attempt:', data);
      try {
        const result = await authApi.login(data);
        setDebugInfo('Login successful!');
        return result;
      } catch (error: any) {
        console.error('Login error details:', error);
        setDebugInfo(`Error: ${error?.response?.data?.message || error?.message || 'Unknown error'}`);
        throw error;
      }
    },
    onSuccess: (data) => {
      console.log('Login success:', data);
      login(data);
    },
    onError: (error: any) => {
      console.error('Login mutation error:', error);
      setDebugInfo(`Login failed: ${error?.response?.data?.message || error?.message || 'Please try again'}`);
    },
  });

  const onSubmit = (data: LoginDto) => {
    setDebugInfo('');
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-primary-100">
            <LogIn className="h-6 w-6 text-primary-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to CRM
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Investment Service Business Management
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                type="email"
                className="mt-1 input"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1 relative">
                <input
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                  type={showPassword ? 'text' : 'password'}
                  className="input pr-10"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>
          </div>

          {debugInfo && (
            <div className={`rounded-md p-4 ${debugInfo.includes('Error') || debugInfo.includes('failed') ? 'bg-red-50' : 'bg-blue-50'}`}>
              <p className={`text-sm ${debugInfo.includes('Error') || debugInfo.includes('failed') ? 'text-red-800' : 'text-blue-800'}`}>
                {debugInfo}
              </p>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loginMutation.isPending ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                'Sign in'
              )}
            </button>
          </div>

          <div className="text-center">
            <div className="text-sm text-gray-600">
              <p className="font-medium">Demo Credentials:</p>
              <p>Email: admin@crm.com</p>
              <p>Password: Admin@123</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
