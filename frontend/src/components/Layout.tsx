import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Home, 
  Users, 
  Calendar, 
  MessageSquare, 
  LogOut,
  Menu,
  X,
  StickyNote,
  Target,
  Clock,
  Bell,
  ChevronDown,
  ChevronRight,
  Tag,
  FileText,
  Mail,
  Folder,
  Shield,
  Database
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout, hasRole } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [expandedGroups, setExpandedGroups] = React.useState<string[]>(['main']);

  const getEmployeeManagementItems = () => {
    const items = [
      { name: 'Employees', href: '/employees', icon: Users },
      { name: 'Departments', href: '/departments', icon: Tag },
    ];
    
    if (hasRole('Admin') || hasRole('HR')) {
      items.push({ name: 'User Roles', href: '/user-roles', icon: Shield });
    }
    
    if (hasRole('Admin')) {
      items.push({ name: 'Data Migration', href: '/data-migration', icon: Database });
    }
    
    return items;
  };

  const navigationGroups = [
    {
      id: 'main',
      name: 'Main',
      items: [
        { name: 'Dashboard', href: '/', icon: Home },
      ]
    },
    {
      id: 'client-management',
      name: 'Client Management',
      items: [
        { name: 'Clients', href: '/clients', icon: Users },
        { name: 'Client Types', href: '/client-types', icon: Tag },
        { name: 'Notes', href: '/notes', icon: StickyNote },
      ]
    },
    {
      id: 'scheduling',
      name: 'Scheduling',
      items: [
        { name: 'Meetings', href: '/meetings', icon: MessageSquare },
        { name: 'Meeting Types', href: '/meeting-types', icon: Tag },
        { name: 'Calendar', href: '/calendar', icon: Calendar },
        { name: 'Schedules', href: '/schedules', icon: Clock },
        { name: 'Reminders', href: '/reminders', icon: Bell },
      ]
    },
    {
      id: 'planning',
      name: 'Planning',
      items: [
        { name: 'Action Plans', href: '/action-plans', icon: Target },
      ]
    },
    {
      id: 'employee-management',
      name: 'Employee Management',
      items: getEmployeeManagementItems()
    },
    {
      id: 'reports',
      name: 'Reports & Files',
      items: [
        { name: 'Advanced Reports', href: '/reports', icon: FileText },
        { name: 'Email Notifications', href: '/notifications', icon: Mail },
        { name: 'File Management', href: '/files', icon: Folder },
      ]
    }
  ];

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white">
          <div className="flex h-16 items-center justify-between px-4">
            <h1 className="text-xl font-bold text-gray-900">CRM System</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigationGroups.map((group) => (
              <div key={group.id} className="space-y-1">
                <button
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md"
                >
                  <span>{group.name}</span>
                  {expandedGroups.includes(group.id) ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
                {expandedGroups.includes(group.id) && (
                  <div className="ml-4 space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                            isActive(item.href)
                              ? 'bg-primary-100 text-primary-900'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          <Icon className="mr-3 h-5 w-5" />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200">
          <div className="flex h-16 items-center px-4">
            <h1 className="text-xl font-bold text-gray-900">CRM System</h1>
          </div>
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigationGroups.map((group) => (
              <div key={group.id} className="space-y-1">
                <button
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md"
                >
                  <span>{group.name}</span>
                  {expandedGroups.includes(group.id) ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
                {expandedGroups.includes(group.id) && (
                  <div className="ml-4 space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                            isActive(item.href)
                              ? 'bg-primary-100 text-primary-900'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          <Icon className="mr-3 h-5 w-5" />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1"></div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="flex items-center gap-x-2">
                <span className="text-sm font-medium text-gray-700">
                  {user?.firstName} {user?.lastName}
                </span>
                <span className="text-xs text-gray-500">({user?.role})</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-x-2 text-sm text-gray-700 hover:text-gray-900"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
