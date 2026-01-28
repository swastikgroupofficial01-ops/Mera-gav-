export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export enum UserStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED'
}

export interface User {
  id: string;
  phone: string;
  name: string;
  fatherName: string;
  ward: string;
  villageName: string;
  role: UserRole;
  status: UserStatus;
  joinedAt: number;
}

export enum AnnouncementType {
  MEETING = 'GRAM_SABHA',
  UTILITY = 'BIJLI_PANI',
  SCHEME = 'SARKARI_YOJNA',
  EVENT = 'KARYAKRAM',
  OTHER = 'ANYA'
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string; // ISO Date string
  type: AnnouncementType;
  authorName: string;
  timestamp: number;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  icon: string; // Icon name
  isRestricted?: boolean; // If true, only admin can post
}

export interface Message {
  id: string;
  groupId: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: number;
}

export type ViewState = 'AUTH' | 'REGISTER' | 'PENDING' | 'DASHBOARD' | 'GROUPS' | 'CHAT' | 'ADMIN' | 'PROFILE';