// API Constants
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
export const API_V1 = `${API_BASE_URL}/api/v1`;

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  AUTH_REGISTER: `${API_V1}/auth/register`,
  AUTH_LOGIN: `${API_V1}/auth/login`,

  // Agencies
  AGENCIES: `${API_V1}/agencies`,
  AGENCY_BY_ID: (id: string) => `${API_V1}/agencies/${id}`,

  // Projects
  PROJECTS: `${API_V1}/projects`,
  PROJECT_BY_ID: (id: string) => `${API_V1}/projects/${id}`,

  // Reviews
  REVIEWS: `${API_V1}/reviews`,
  REVIEWS_BY_AGENCY: (agencyId: string) => `${API_V1}/reviews/agency/${agencyId}`,

  // Users
  USERS: `${API_V1}/users`,
  USER_ME: `${API_V1}/users/me`,
  USER_BY_ID: (id: string) => `${API_V1}/users/${id}`,
};

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_PAGE = 1;

// Categories
export const CATEGORIES = [
  { id: '1', name: 'Web Development', slug: 'web-development' },
  { id: '2', name: 'Mobile Development', slug: 'mobile-development' },
  { id: '3', name: 'UI/UX Design', slug: 'ui-ux-design' },
  { id: '4', name: 'Branding', slug: 'branding' },
  { id: '5', name: 'Digital Marketing', slug: 'digital-marketing' },
];

// Countries
export const COUNTRIES = [
  'UAE',
  'Saudi Arabia',
  'Egypt',
  'Lebanon',
  'Jordan',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
  'Morocco',
  'Tunisia',
];

// Budget Types
export const BUDGET_TYPES = [
  { value: 'FIXED', label: 'Fixed Price' },
  { value: 'HOURLY', label: 'Hourly Rate' },
  { value: 'RANGE', label: 'Price Range' },
];

// Project Status
export const PROJECT_STATUSES = [
  { value: 'OPEN', label: 'Open', color: 'green' },
  { value: 'IN_PROGRESS', label: 'In Progress', color: 'blue' },
  { value: 'COMPLETED', label: 'Completed', color: 'gray' },
  { value: 'CANCELLED', label: 'Cancelled', color: 'red' },
];

// User Roles
export const USER_ROLES = [
  { value: 'CLIENT', label: 'Client' },
  { value: 'AGENCY', label: 'Agency' },
  { value: 'ADMIN', label: 'Admin' },
];
