import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import ClientDetail from './pages/ClientDetail';
import ClientTypes from './pages/ClientTypes';
import Meetings from './pages/Meetings';
import MeetingDetail from './pages/MeetingDetail';
import MeetingTypes from './pages/MeetingTypes';
import Calendar from './pages/Calendar';
import ActionPlans from './pages/ActionPlans';
import Notes from './pages/Notes';
import Schedules from './pages/Schedules';
import Reminders from './pages/Reminders';
import Employees from './pages/Employees';
import EmployeeManagement from './pages/EmployeeManagement';
import Departments from './pages/Departments';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import Files from './pages/Files';
import UserRoles from './pages/UserRoles';
import DataMigration from './pages/DataMigration';

function App() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:id" element={<ClientDetail />} />
        <Route path="/client-types" element={<ClientTypes />} />
        <Route path="/meetings" element={<Meetings />} />
        <Route path="/meetings/:id" element={<MeetingDetail />} />
        <Route path="/meeting-types" element={<MeetingTypes />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/action-plans" element={<ActionPlans />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/schedules" element={<Schedules />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employee-management" element={<EmployeeManagement />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/files" element={<Files />} />
        <Route path="/user-roles" element={<UserRoles />} />
        <Route path="/data-migration" element={<DataMigration />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
