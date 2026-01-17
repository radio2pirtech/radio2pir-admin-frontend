import { authEndpoints } from '../endpoints/authEndpoints';
import { apiRequest } from './api';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

interface LoginResponse {
  accessToken?: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  data?: {
    accessToken?: string;
    token?: string;
    user?: {
      id: string;
      name: string;
      email: string;
    };
  };
}

export const authService = {
  // ✅ Handle various response structures
  login: async (data: LoginPayload) => {
    const response = await apiRequest.post<LoginResponse>(authEndpoints.login, data);

    console.log('Raw API response:', response); // Debug log

    // Handle nested data structure
    const actualResponse = response.data || response;

    // Handle both possible token field names
    const token = actualResponse.accessToken || actualResponse.token;

    // Handle user object
    const user = actualResponse.user;

    // Ensure we always return the usable data
    return {
      token: token,
      user: user,
    };
  },

  // Handle social login/upsert from OAuth providers
  socialUpsert: async (data: {
    provider: string;
    providerId?: string;
    email?: string;
    name?: string;
    accessToken?: string;
    avatar?: string;
  }) => {
    // many backends accept provider info to create or update a user
    const response = await apiRequest.post<LoginResponse>(authEndpoints.social, data);

    // Handle nested data structure
    const actualResponse = response.data || response;

    // Handle both possible token field names
    const token = actualResponse.accessToken || actualResponse.token;

    return {
      token: token,
      user: actualResponse.user,
    };
  },

  // ✅ Keep register simple
  register: async (data: RegisterPayload) => {
    const response = await apiRequest.post<any>(authEndpoints.register, data);
    return response;
  },
};
