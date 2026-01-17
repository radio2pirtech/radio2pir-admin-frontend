import axios,{ AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

api.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Global 401 handling
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized – session expired or invalid");
      // optional:
      // signOut({ callbackUrl: "/admin/login" });
    }
    return Promise.reject(error);
  }
);

export const apiRequest = {
  get: async <T>(url: string, config?: AxiosRequestConfig) =>
    (await api.get<T>(url, config)).data,

  post: async <T>(url: string, data: any, config?: AxiosRequestConfig) =>
    (await api.post<T>(url, data, config)).data,

  put: async <T>(url: string, data: any, config?: AxiosRequestConfig) =>
    (await api.put<T>(url, data, config)).data,

  delete: async <T>(url: string, config?: AxiosRequestConfig) =>
    (await api.delete<T>(url, config)).data,
};

export const uploadFile = async <T>(url: string, file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest.post<T>(url, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const fetchWithPagination = async <T>(
  url: string,
  page = 1,
  limit = 10
) => apiRequest.get<T>(`${url}?page=${page}&limit=${limit}`);

export default api;
