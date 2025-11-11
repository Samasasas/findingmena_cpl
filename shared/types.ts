// User Types
export enum UserRole {
  CLIENT = 'CLIENT',
  AGENCY = 'AGENCY',
  ADMIN = 'ADMIN',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Agency Types
export interface AgencyProfile {
  id: string;
  userId: string;
  companyName: string;
  description?: string;
  website?: string;
  logo?: string;
  banner?: string;
  location: string;
  country: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  categoryIds: string[];
  serviceIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Project Types
export enum BudgetType {
  FIXED = 'FIXED',
  HOURLY = 'HOURLY',
  RANGE = 'RANGE',
}

export enum ProjectStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface Project {
  id: string;
  clientId: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  budgetType: BudgetType;
  timeline: string;
  status: ProjectStatus;
  deadline?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Review Types
export interface Review {
  id: string;
  clientId: string;
  agencyId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
  role: UserRole;
}

export interface AuthResponse {
  user: User;
  token: string;
}
