import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Projects API
export const projectAPI = {
  getAllProjects: () => api.get('/projects'),
  getFeaturedProjects: () => api.get('/projects/featured'),
  getProjectById: (id) => api.get(`/projects/${id}`),
};

// Experience API
export const experienceAPI = {
  getAllExperience: () => api.get('/experiences'),
  getCurrentExperience: () => api.get('/experiences/current'),
  getExperienceById: (id) => api.get(`/experiences/${id}`),
};

// Skills API
export const skillAPI = {
  getAllSkills: () => api.get('/skills'),
  getSkillsByCategory: (category) => api.get(`/skills/category/${category}`),
  getSkillById: (id) => api.get(`/skills/${id}`),
};

// Health Check
export const healthAPI = {
  check: () => api.get('/health'),
};

export default api;
