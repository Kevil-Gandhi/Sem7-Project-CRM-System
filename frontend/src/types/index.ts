export interface User {
  userId: number;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface Client {
  id: number;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  dateOfBirth?: string;
  occupation?: string;
  clientTypeId: number;
  clientTypeName: string;
  isAssociate: boolean;
  associateType?: string;
  associationTag?: string;
  referrerName?: string;
  relation?: string;
  notes?: string;
  isActive?: boolean;
  createdAt: string;
  createdByUserName?: string;
}

export interface CreateClientDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  clientTypeId: number;
  isAssociate: boolean;
  isReferenced?: boolean;
  associateType?: string;
  associationTag?: string;
  referrerName?: string;
  relation?: string;
  occupation?: string;
  notes?: string;
}

export interface Meeting {
  meetingId: number;
  clientId: number;
  clientName: string;
  meetingTypeId: number;
  meetingTypeName: string;
  assignedToUserId?: number;
  assignedToUserName?: string;
  meetingMode: boolean;
  place?: string;
  meetingDate: string;
  duration: number;
  agenda?: string;
  discussion?: string;
  conversion: boolean;
  conversionAmount?: number;
  conversionNotes?: string;
  followUpRequired: boolean;
  followUpDate?: string;
  status: string;
  createdAt: string;
}

export interface CreateMeetingDto {
  title: string;
  description?: string;
  meetingDate: string;
  meetingTime: string;
  duration: number;
  location?: string;
  clientId: number;
  meetingTypeId: number;
  status: string;
  notes?: string;
}

export interface Note {
  noteId: number;
  title: string;
  content: string;
  clientId: number;
  clientName: string;
  createdByUserId: number;
  createdByUserName: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateNoteDto {
  title: string;
  content: string;
  clientId: number;
}

export interface ActionPlan {
  actionId: number;
  title: string;
  description?: string;
  clientId: number;
  clientName: string;
  assignedToUserId: number;
  assignedToUserName: string;
  dueDate: string;
  priority: string;
  status: string;
  createdByUserId: number;
  createdByUserName: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateActionPlanDto {
  title: string;
  description?: string;
  clientId: number;
  assignedToUserId: number;
  dueDate: string;
  priority: string;
  status: string;
}

export interface ClientType {
  clientTypeId: number;
  typeName: string;
  description?: string;
}

export interface MeetingType {
  meetingTypeId: number;
  typeName: string;
  description?: string;
  isActive: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  expiresAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
