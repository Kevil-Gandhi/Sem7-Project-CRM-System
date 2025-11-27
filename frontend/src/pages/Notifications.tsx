import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Mail, Send, Clock, Target, Users, MessageCircle, CheckCircle } from 'lucide-react';
import axios from 'axios';

const Notifications: React.FC = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const [results, setResults] = useState<{ [key: string]: string }>({});

  const sendNotificationMutation = useMutation({
    mutationFn: async (endpoint: string) => {
      const response = await axios.post(`http://localhost:5000/api/notifications/${endpoint}`);
      return response.data;
    },
    onSuccess: (data, endpoint) => {
      setResults(prev => ({ ...prev, [endpoint]: data.message }));
      setLoading(null);
    },
    onError: (error, endpoint) => {
      setResults(prev => ({ ...prev, [endpoint]: 'Failed to send notifications' }));
      setLoading(null);
    }
  });

  const handleSendNotification = (endpoint: string, type: string) => {
    setLoading(type);
    setResults(prev => ({ ...prev, [endpoint]: '' }));
    sendNotificationMutation.mutate(endpoint);
  };

  const notificationTypes = [
    {
      id: 'meeting-reminders',
      title: 'Meeting Reminders',
      description: 'Send reminders for meetings scheduled in the next 24-48 hours',
      icon: Clock,
      color: 'bg-blue-500',
      type: 'meeting'
    },
    {
      id: 'action-plan-reminders',
      title: 'Action Plan Due Reminders',
      description: 'Send reminders for action plans due in the next 24-48 hours',
      icon: Target,
      color: 'bg-yellow-500',
      type: 'actionplan'
    },
    {
      id: 'follow-up-reminders',
      title: 'Follow-up Reminders',
      description: 'Send follow-up reminders for clients with completed meetings from 1-2 weeks ago',
      icon: MessageCircle,
      color: 'bg-green-500',
      type: 'followup'
    },
    {
      id: 'send-all',
      title: 'Send All Notifications',
      description: 'Send all types of notifications at once',
      icon: Send,
      color: 'bg-purple-500',
      type: 'all'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Email Notifications</h1>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail size={16} />
          <span>Development Mode - Emails logged to console</span>
        </div>
      </div>

      {/* Notification Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notificationTypes.map((notification) => {
          const Icon = notification.icon;
          const isLoading = loading === notification.type;
          const result = results[notification.id];

          return (
            <div key={notification.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-full ${notification.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{notification.title}</h3>
                  <p className="text-gray-600 mb-4">{notification.description}</p>
                  
                  {result && (
                    <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 text-green-800">
                        <CheckCircle size={16} />
                        <span className="text-sm">{result}</span>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => handleSendNotification(notification.id, notification.type)}
                    disabled={isLoading}
                    className={`w-full px-4 py-2 rounded-lg text-white font-medium transition-colors ${
                      isLoading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : `${notification.color} hover:opacity-90`
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <Send size={16} />
                        Send Notifications
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Email Templates Preview */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Email Templates</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Meeting Reminder Template</h4>
              <div className="bg-gray-50 p-4 rounded-lg text-sm">
                <div className="font-medium mb-2">Subject: Meeting Reminder: [Meeting Title]</div>
                <div className="text-gray-600">
                  <p>Dear [Client Name],</p>
                  <p>This is a reminder for your upcoming meeting:</p>
                  <ul className="list-disc list-inside my-2">
                    <li>Title: [Meeting Title]</li>
                    <li>Date & Time: [Meeting Date]</li>
                    <li>Location: [Location]</li>
                  </ul>
                  <p>We look forward to meeting with you.</p>
                  <p>Best regards, CRM Team</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Action Plan Due Template</h4>
              <div className="bg-gray-50 p-4 rounded-lg text-sm">
                <div className="font-medium mb-2">Subject: Action Plan Due: [Action Plan Title]</div>
                <div className="text-gray-600">
                  <p>Dear [Client Name],</p>
                  <p>This is a reminder that the following action plan is due:</p>
                  <ul className="list-disc list-inside my-2">
                    <li>Title: [Action Plan Title]</li>
                    <li>Due Date: [Due Date]</li>
                  </ul>
                  <p>Please ensure completion by the due date.</p>
                  <p>Best regards, CRM Team</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Welcome Email Template</h4>
              <div className="bg-gray-50 p-4 rounded-lg text-sm">
                <div className="font-medium mb-2">Subject: Welcome to Our CRM System</div>
                <div className="text-gray-600">
                  <p>Dear [Client Name],</p>
                  <p>Welcome to our CRM system! We're excited to work with you.</p>
                  <p>Our team will be in touch soon to discuss your needs and how we can help.</p>
                  <p>If you have any questions, please don't hesitate to contact us.</p>
                  <p>Best regards, CRM Team</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Follow-up Reminder Template</h4>
              <div className="bg-gray-50 p-4 rounded-lg text-sm">
                <div className="font-medium mb-2">Subject: Follow-up Reminder</div>
                <div className="text-gray-600">
                  <p>Dear [Client Name],</p>
                  <p>This is a follow-up reminder regarding our recent meeting: [Last Meeting Title]</p>
                  <p>We wanted to check in and see if you have any questions or need any additional information.</p>
                  <p>Please feel free to reach out to us at any time.</p>
                  <p>Best regards, CRM Team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Email Configuration</h4>
            <p className="text-sm text-blue-700 mt-1">
              Currently running in Development mode. Emails are logged to the backend console instead of being sent. 
              To enable actual email sending, update the Email configuration in appsettings.json and set Mode to "Production".
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
