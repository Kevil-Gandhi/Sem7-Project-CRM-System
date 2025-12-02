import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import axios from 'axios';
import { Plus, AlertTriangle, X } from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  backgroundColor: string;
  borderColor: string;
  extendedProps: any;
}

const Calendar: React.FC = () => {
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [conflicts, setConflicts] = useState<any[]>([]);
  const queryClient = useQueryClient();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['calendar-events'],
    queryFn: async (): Promise<CalendarEvent[]> => {
      const response = await axios.get('http://localhost:5000/api/calendar/events');
      return response.data;
    },
    refetchOnWindowFocus: false,
    staleTime: 30000, // 30 seconds
  });

  // Extract unique clients from events as a workaround
  const clients = React.useMemo(() => {
    const clientMap = new Map();
    let clientId = 2; // Start from 2 since 1 doesn't exist
    
    events.forEach((event: CalendarEvent) => {
      if (event.extendedProps?.client && event.extendedProps.client !== 'null') {
        const clientName = event.extendedProps.client;
        if (!clientMap.has(clientName)) {
          const nameParts = clientName.split(' ');
          clientMap.set(clientName, {
            clientId: clientId++, // Use valid IDs starting from 2
            firstName: nameParts[0] || clientName,
            lastName: nameParts.slice(1).join(' ') || '',
            fullName: clientName,
            email: `${clientName.toLowerCase().replace(/\s+/g, '.')}@example.com`
          });
        }
      }
    });
    
    return Array.from(clientMap.values());
  }, [events]);

  const { data: meetingTypes = [] } = useQuery({
    queryKey: ['meeting-types'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/lookup/meeting-types');
      return response.data;
    }
  });

  const createMeetingMutation = useMutation({
    mutationFn: async (meetingData: any) => {
      const response = await axios.post('http://localhost:5000/api/calendar/meeting', meetingData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      setShowCreateModal(false);
      setConflicts([]);
      alert('✅ Meeting created successfully!');
    },
    onError: (error: any) => {
      console.error('Error creating meeting:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Failed to create meeting';
      alert(`❌ ${errorMessage}`);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async ({ type, id }: { type: string; id: number }) => {
      await axios.delete(`http://localhost:5000/api/calendar/${type}/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      setShowEventModal(false);
      setSelectedEvent(null);
    }
  });

  const updateMeetingMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      const response = await axios.put(`http://localhost:5000/api/calendar/meeting/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
    }
  });

  const checkConflicts = async (start: Date, end: Date, excludeId?: number) => {
    try {
      const response = await axios.get('http://localhost:5000/api/calendar/conflicts', {
        params: {
          start: start.toISOString(),
          end: end.toISOString(),
          excludeId
        }
      });
      setConflicts(response.data.conflicts || []);
      return response.data.hasConflicts;
    } catch (error) {
      return false;
    }
  };

  const handleDateSelect = (selectInfo: any) => {
    setSelectedDate(selectInfo.start);
    setShowCreateModal(true);
  };

  const handleEventClick = (clickInfo: any) => {
    setSelectedEvent(clickInfo.event);
    setShowEventModal(true);
  };

  const handleEventDrop = async (dropInfo: any) => {
    const eventId = dropInfo.event.id;
    if (eventId.startsWith('meeting-')) {
      const meetingId = parseInt(eventId.replace('meeting-', ''));
      const hasConflicts = await checkConflicts(dropInfo.event.start, dropInfo.event.end, meetingId);
      
      if (hasConflicts) {
        dropInfo.revert();
        alert('This time slot conflicts with another meeting!');
        return;
      }

      updateMeetingMutation.mutate({
        id: meetingId,
        data: {
          start: dropInfo.event.start,
          end: dropInfo.event.end
        }
      });
    } else {
      dropInfo.revert();
    }
  };

  const handleCreateMeeting = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const start = new Date(selectedDate!);
      const startTime = formData.get('startTime') as string;
      const duration = parseInt(formData.get('duration') as string);
      
      if (!startTime) {
        alert('❌ Please select a start time');
        return;
      }
      
      if (!duration || duration <= 0) {
        alert('❌ Please enter a valid duration');
        return;
      }
      
      const [hours, minutes] = startTime.split(':').map(Number);
      start.setHours(hours, minutes, 0, 0);
      
      const end = new Date(start);
      end.setMinutes(end.getMinutes() + duration);

      const hasConflicts = await checkConflicts(start, end);
      if (hasConflicts) {
        return; // Show conflicts, don't create
      }

      const clientId = parseInt(formData.get('clientId') as string);
      const meetingTypeId = parseInt(formData.get('meetingTypeId') as string);
      
      if (!clientId || clientId <= 0) {
        alert('❌ Please select a client');
        return;
      }
      
      if (!meetingTypeId || meetingTypeId <= 0) {
        alert('❌ Please select a meeting type');
        return;
      }

      const meetingData = {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        start: start.toISOString(),
        end: end.toISOString(),
        location: formData.get('location') as string,
        clientId: clientId,
        meetingTypeId: meetingTypeId
      };

      console.log('Creating meeting with data:', meetingData);
      createMeetingMutation.mutate(meetingData);
    } catch (error) {
      console.error('Error in handleCreateMeeting:', error);
      alert('❌ Error creating meeting. Please check the form data.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Calendar</h1>
        <button
          onClick={() => {
            setSelectedDate(new Date());
            setShowCreateModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} />
          New Meeting
        </button>
      </div>

      {/* Legend */}
      <div className="mb-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Meetings</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>Cancelled</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 rounded"></div>
          <span>Schedules</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span>Action Plans Due</span>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          events={events}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={true}
          editable={true}
          droppable={true}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          height="auto"
          eventDisplay="block"
        />
      </div>

      {/* Event Details Modal */}
      {showEventModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Event Details</h2>
              <button onClick={() => setShowEventModal(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <strong>Title:</strong> {selectedEvent.title}
              </div>
              <div>
                <strong>Start:</strong> {new Date(selectedEvent.start).toLocaleString()}
              </div>
              {selectedEvent.end && (
                <div>
                  <strong>End:</strong> {new Date(selectedEvent.end).toLocaleString()}
                </div>
              )}
              <div>
                <strong>Type:</strong> {selectedEvent.extendedProps.type}
              </div>
              {selectedEvent.extendedProps.client && (
                <div>
                  <strong>Client:</strong> {selectedEvent.extendedProps.client}
                </div>
              )}
              {selectedEvent.extendedProps.location && (
                <div>
                  <strong>Location:</strong> {selectedEvent.extendedProps.location}
                </div>
              )}
              {selectedEvent.extendedProps.status && (
                <div>
                  <strong>Status:</strong> {selectedEvent.extendedProps.status}
                </div>
              )}
              {selectedEvent.extendedProps.description && (
                <div>
                  <strong>Description:</strong> {selectedEvent.extendedProps.description}
                </div>
              )}
            </div>
            <div className="flex justify-between mt-6">
              {selectedEvent.extendedProps.type === 'meeting' && (
                <button
                  onClick={() => {
                    const meetingId = selectedEvent.id.replace('meeting-', '');
                    deleteMutation.mutate({ type: 'meeting', id: parseInt(meetingId) });
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  disabled={deleteMutation.isPending}
                >
                  {deleteMutation.isPending ? 'Deleting...' : 'Delete Meeting'}
                </button>
              )}
              {selectedEvent.extendedProps.type === 'schedule' && (
                <button
                  onClick={() => {
                    const scheduleId = selectedEvent.id.replace('schedule-', '');
                    deleteMutation.mutate({ type: 'schedule', id: parseInt(scheduleId) });
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  disabled={deleteMutation.isPending}
                >
                  {deleteMutation.isPending ? 'Deleting...' : 'Delete Schedule'}
                </button>
              )}
              {selectedEvent.extendedProps.type === 'actionplan' && (
                <button
                  onClick={() => {
                    const actionId = selectedEvent.id.replace('actionplan-', '');
                    deleteMutation.mutate({ type: 'actionplan', id: parseInt(actionId) });
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  disabled={deleteMutation.isPending}
                >
                  {deleteMutation.isPending ? 'Deleting...' : 'Delete Action Plan'}
                </button>
              )}
              <button
                onClick={() => setShowEventModal(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Meeting Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Create Meeting</h2>
              <button onClick={() => { setShowCreateModal(false); setConflicts([]); }}>
                <X size={24} />
              </button>
            </div>

            {conflicts.length > 0 && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 text-red-800 mb-2">
                  <AlertTriangle size={16} />
                  <strong>Scheduling Conflicts Detected!</strong>
                </div>
                {conflicts.map((conflict, index) => (
                  <div key={index} className="text-sm text-red-700">
                    {conflict.title} with {conflict.client} ({new Date(conflict.start).toLocaleTimeString()} - {new Date(conflict.end).toLocaleTimeString()})
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleCreateMeeting} className="space-y-4">
              <input
                name="title"
                placeholder="Meeting Title"
                required
                className="w-full border rounded-lg px-3 py-2"
              />
              <textarea
                name="description"
                placeholder="Description"
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  name="startTime"
                  type="time"
                  required
                  className="border rounded-lg px-3 py-2"
                />
                <input
                  name="duration"
                  type="number"
                  placeholder="Duration (min)"
                  defaultValue="60"
                  required
                  className="border rounded-lg px-3 py-2"
                />
              </div>
              <input
                name="location"
                placeholder="Location"
                className="w-full border rounded-lg px-3 py-2"
              />
              <select
                name="clientId"
                required
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select Client</option>
                {clients.map((client: any) => (
                  <option key={client.clientId} value={client.clientId}>
                    {client.firstName} {client.lastName}
                  </option>
                ))}
              </select>
              <select
                name="meetingTypeId"
                required
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select Meeting Type</option>
                {meetingTypes.map((type: any) => (
                  <option key={type.meetingTypeId} value={type.meetingTypeId}>
                    {type.typeName}
                  </option>
                ))}
              </select>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => { setShowCreateModal(false); setConflicts([]); }}
                  className="px-4 py-2 text-gray-600 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={conflicts.length > 0}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                >
                  Create Meeting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
