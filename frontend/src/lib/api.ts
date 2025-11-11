import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
const API_V1 = `${API_BASE_URL}/api/v1`

export const apiClient = axios.create({
  baseURL: API_V1,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const api = {
  // Auth endpoints
  auth: {
    register: (data: unknown) => apiClient.post('/auth/register', data),
    login: (data: unknown) => apiClient.post('/auth/login', data),
  },

  // Agency endpoints
  agencies: {
    list: (params?: unknown) => apiClient.get('/agencies', { params }),
    get: (id: string) => apiClient.get(`/agencies/${id}`),
    update: (id: string, data: unknown) => apiClient.put(`/agencies/${id}`, data),
  },

  // Project endpoints
  projects: {
    list: (params?: unknown) => apiClient.get('/projects', { params }),
    get: (id: string) => apiClient.get(`/projects/${id}`),
    create: (data: unknown) => apiClient.post('/projects', data),
    update: (id: string, data: unknown) => apiClient.put(`/projects/${id}`, data),
  },

  // Review endpoints
  reviews: {
    list: (params?: unknown) => apiClient.get('/reviews', { params }),
    getByAgency: (agencyId: string) => apiClient.get(`/reviews/agency/${agencyId}`),
    create: (data: unknown) => apiClient.post('/reviews', data),
  },

  // User endpoints
  users: {
    getMe: () => apiClient.get('/users/me'),
    get: (id: string) => apiClient.get(`/users/${id}`),
    update: (id: string, data: unknown) => apiClient.put(`/users/${id}`, data),
  },
}
