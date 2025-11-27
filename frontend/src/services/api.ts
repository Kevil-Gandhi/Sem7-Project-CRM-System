import axios from 'axios';
import { 
  LoginDto, 
  LoginResponse, 
  Client, 
  CreateClientDto, 
  Meeting, 
  CreateMeetingDto,
  ClientType,
  MeetingType
} from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('🚀 REQUEST:', config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('❌ REQUEST ERROR:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => {
    console.log('✅ RESPONSE:', response.status, response.config.method?.toUpperCase(), response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ RESPONSE ERROR:', {
      status: error.response?.status,
      method: error.config?.method?.toUpperCase(),
      url: error.config?.url,
      data: error.response?.data,
      message: error.message
    });
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: async (loginDto: LoginDto): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', loginDto);
    return response.data;
  },
};

// Client API
export const clientApi = {
  getAll: async (): Promise<Client[]> => {
    const response = await api.get('/clients');
    return response.data;
  },
  
  getById: async (id: number): Promise<Client> => {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  },
  
  create: async (client: CreateClientDto): Promise<{id: number, message: string}> => {
    console.log('🔄 API CREATE CALL:', { client });
    try {
      const response = await api.post('/clients', client);
      console.log('✅ API CREATE SUCCESS:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ API CREATE ERROR:', error.response?.data || error.message);
      throw error;
    }
  },
  
  update: async (id: number, client: CreateClientDto): Promise<Client> => {
    console.log('🔄 API UPDATE CALL:', { id, client });
    try {
      const response = await api.put(`/clients/${id}`, client);
      console.log('✅ API UPDATE SUCCESS:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ API UPDATE ERROR:', error.response?.data || error.message);
      throw error;
    }
  },
  
  delete: async (id: number): Promise<void> => {
    await api.delete(`/clients/${id}`);
  },
  
  search: async (searchTerm: string): Promise<Client[]> => {
    const response = await api.get(`/clients/search?searchTerm=${encodeURIComponent(searchTerm)}`);
    return response.data;
  },
};

// Notes API
export const notesApi = {
  getAll: async () => {
    const response = await api.get('/notes');
    return response.data;
  },
  
  getByClient: async (clientId: number) => {
    const response = await api.get(`/notes/client/${clientId}`);
    return response.data;
  },
  
  create: async (note: any) => {
    const response = await api.post('/notes', note);
    return response.data;
  },
  
  update: async (id: number, note: any) => {
    const response = await api.put(`/notes/${id}`, note);
    return response.data;
  },
  
  delete: async (id: number) => {
    await api.delete(`/notes/${id}`);
  },
};

// User API
export const userApi = {
  getAll: async () => {
    const response = await api.get('/users');
    return response.data;
  },
};

// Meeting API
export const meetingApi = {
  getAll: async (): Promise<Meeting[]> => {
    const response = await api.get('/meetings');
    return response.data;
  },
  
  getById: async (id: number): Promise<Meeting> => {
    const response = await api.get(`/meetings/${id}`);
    return response.data;
  },
  
  create: async (meeting: CreateMeetingDto): Promise<Meeting> => {
    const response = await api.post('/meetings', meeting);
    return response.data;
  },
  
  update: async (id: number, meeting: CreateMeetingDto): Promise<Meeting> => {
    const response = await api.put(`/meetings/${id}`, { ...meeting, meetingId: id });
    return response.data;
  },
  
  delete: async (id: number): Promise<void> => {
    await api.delete(`/meetings/${id}`);
  },
  
  getByClient: async (clientId: number): Promise<Meeting[]> => {
    const response = await api.get(`/meetings/client/${clientId}`);
    return response.data;
  },
  
  getByDateRange: async (startDate: string, endDate: string): Promise<Meeting[]> => {
    const response = await api.get(`/meetings/calendar?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  },
  
  checkAvailability: async (meetingDate: string, duration: number, excludeMeetingId?: number): Promise<{ isAvailable: boolean }> => {
    const params = new URLSearchParams({
      meetingDate,
      duration: duration.toString(),
    });
    
    if (excludeMeetingId) {
      params.append('excludeMeetingId', excludeMeetingId.toString());
    }
    
    const response = await api.get(`/meetings/check-availability?${params}`);
    return response.data;
  },
};

// Lookup API
export const lookupApi = {
  getClientTypes: async (): Promise<ClientType[]> => {
    const response = await api.get('/lookup/client-types');
    return response.data;
  },
  
  getMeetingTypes: async (): Promise<MeetingType[]> => {
    const response = await api.get('/lookup/meeting-types');
    return response.data;
  },
  
  getUsers: async (): Promise<Array<{ userId: number; name: string; role: string }>> => {
    const response = await api.get('/lookup/users');
    return response.data;
  },
};

export default api;
