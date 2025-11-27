import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users, Calendar, Target, Building2, TrendingUp, Clock, AlertTriangle, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import PermissionGuard from '../components/PermissionGuard';
import PermissionTest from '../components/PermissionTest';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import axios from 'axios';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

// Upcoming Reminders Widget Component
const UpcomingRemindersWidget: React.FC = () => {
  const { data: upcomingReminders = [], isLoading } = useQuery({
    queryKey: ['upcomingReminders'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/reminders/upcoming');
      return response.data;
    },
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Bell className="h-5 w-5 text-blue-600" />
          Upcoming Reminders
        </h3>
        {upcomingReminders.length > 0 && (
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {upcomingReminders.length} pending
          </span>
        )}
      </div>
      
      {upcomingReminders.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Bell className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p>No upcoming reminders</p>
          <p className="text-sm">You're all caught up! 🎉</p>
        </div>
      ) : (
        <div className="space-y-3">
          {upcomingReminders.slice(0, 5).map((reminder: any) => (
            <div key={reminder.reminderId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-sm text-gray-900">{reminder.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">
                    {new Date(reminder.reminderDate).toLocaleDateString()} at {new Date(reminder.reminderDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                  <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                    {reminder.type}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">{reminder.assignedToUserName}</div>
              </div>
            </div>
          ))}
          {upcomingReminders.length > 5 && (
            <div className="text-center pt-2">
              <a href="/reminders" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View all {upcomingReminders.length} reminders →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

interface DashboardData {
  clientStats: {
    total: number;
    byType: { type: string; count: number }[];
    newThisMonth: number;
  };
  meetingStats: {
    total: number;
    byStatus: { status: string; count: number }[];
    upcoming: number;
    thisWeek: number;
  };
  actionPlanStats: {
    total: number;
    byStatus: { status: string; count: number }[];
    byPriority: { priority: string; count: number }[];
    overdue: number;
  };
  employeeStats: {
    total: number;
    byDepartment: { department: string; count: number }[];
    byStatus: { status: string; count: number }[];
  };
  recentActivities: { type: string; name: string; date: string }[];
}

const Dashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { user } = useAuth();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['dashboard-analytics'],
    queryFn: async (): Promise<DashboardData> => {
      const response = await axios.get('http://localhost:5000/api/analytics/dashboard');
      return response.data;
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!dashboardData) {
    return <div>No data available</div>;
  }

  const clientTypeChartData = {
    labels: dashboardData.clientStats.byType.map(item => item.type),
    datasets: [
      {
        data: dashboardData.clientStats.byType.map(item => item.count),
        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
        borderWidth: 0,
      },
    ],
  };

  const meetingStatusChartData = {
    labels: dashboardData.meetingStats.byStatus.map(item => item.status),
    datasets: [
      {
        label: 'Meetings',
        data: dashboardData.meetingStats.byStatus.map(item => item.count),
        backgroundColor: '#3B82F6',
        borderColor: '#2563EB',
        borderWidth: 1,
      },
    ],
  };

  const actionPlanPriorityData = {
    labels: dashboardData.actionPlanStats.byPriority.map(item => item.priority),
    datasets: [
      {
        data: dashboardData.actionPlanStats.byPriority.map(item => item.count),
        backgroundColor: ['#EF4444', '#F59E0B', '#10B981'],
        borderWidth: 0,
      },
    ],
  };

  const departmentChartData = {
    labels: dashboardData.employeeStats.byDepartment.map(item => item.department),
    datasets: [
      {
        label: 'Employees',
        data: dashboardData.employeeStats.byDepartment.map(item => item.count),
        backgroundColor: '#10B981',
        borderColor: '#059669',
        borderWidth: 1,
      },
    ],
  };

  const StatCard = ({ title, value, icon: Icon, color, subtitle }: any) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-500">
            Welcome, {user?.firstName} {user?.lastName}
          </div>
          <div className="text-sm text-gray-500">
            Last updated: {currentTime.toLocaleString()}
          </div>
        </div>
      </div>

      {/* User Role Info */}
      {user && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-blue-900">Your Access Level</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {user.role}
                </span>
                {user.roles && user.roles.length > 0 && (
                  <div className="flex gap-1">
                    {user.roles.map((role: string) => (
                      <span key={role} className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs">
                        {role}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-700">
                {user.permissions?.length || 0} permissions assigned
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Clients"
          value={dashboardData.clientStats.total}
          icon={Users}
          color="bg-blue-500"
          subtitle={`+${dashboardData.clientStats.newThisMonth} this month`}
        />
        <StatCard
          title="Total Meetings"
          value={dashboardData.meetingStats.total}
          icon={Calendar}
          color="bg-green-500"
          subtitle={`${dashboardData.meetingStats.upcoming} upcoming`}
        />
        <StatCard
          title="Action Plans"
          value={dashboardData.actionPlanStats.total}
          icon={Target}
          color="bg-yellow-500"
          subtitle={`${dashboardData.actionPlanStats.overdue} overdue`}
        />
        <StatCard
          title="Employees"
          value={dashboardData.employeeStats.total}
          icon={Building2}
          color="bg-purple-500"
        />
      </div>

      {/* Upcoming Reminders Widget */}
      <UpcomingRemindersWidget />

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Clients by Type</h3>
          <div className="h-64">
            <Doughnut 
              data={clientTypeChartData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
              }} 
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Meetings by Status</h3>
          <div className="h-64">
            <Bar 
              data={meetingStatusChartData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
              }} 
            />
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Action Plans by Priority</h3>
          <div className="h-64">
            <Doughnut 
              data={actionPlanPriorityData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
              }} 
            />
          </div>
        </div>

        {/* Permission Test Panel */}
        <PermissionTest />
      </div>

      {/* Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Employees by Department</h3>
          <div className="h-64">
            <Bar 
              data={departmentChartData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
              }} 
            />
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Recent Activities</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {dashboardData.recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  activity.type === 'Client' ? 'bg-blue-100' :
                  activity.type === 'Meeting' ? 'bg-green-100' : 'bg-yellow-100'
                }`}>
                  {activity.type === 'Client' && <Users className="h-4 w-4 text-blue-600" />}
                  {activity.type === 'Meeting' && <Calendar className="h-4 w-4 text-green-600" />}
                  {activity.type === 'Action Plan' && <Target className="h-4 w-4 text-yellow-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    New {activity.type}: {activity.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(activity.date).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">This Week</p>
              <p className="text-xl font-bold text-gray-900">{dashboardData.meetingStats.thisWeek} Meetings</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Upcoming</p>
              <p className="text-xl font-bold text-gray-900">{dashboardData.meetingStats.upcoming} Meetings</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <AlertTriangle className="h-8 w-8 text-red-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-xl font-bold text-gray-900">{dashboardData.actionPlanStats.overdue} Action Plans</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
