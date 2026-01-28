
export enum UserRole {
  COACH = 'COACH',
  CUSTOMER = 'CUSTOMER',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio?: string;
}

export interface Coach extends User {
  expertise: string[];
  languages: string[];
  rating: number;
  reviewsCount: number;
  hourlyRate: number;
  specialties: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  isAI?: boolean;
}

export interface Session {
  id: string;
  coachId: string;
  customerId: string;
  status: 'pending' | 'active' | 'completed';
  date: string;
}
