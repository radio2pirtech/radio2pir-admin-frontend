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
}

interface LoginResponse {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export const authService = {
  // ✅ Handle full response with { token, user }
  login: async (data: LoginPayload) => {
    const response = await apiRequest.post<LoginResponse>(authEndpoints.login, data);

    // Ensure we always return the usable data
    return {
      token: response.accessToken,
      user: response.user,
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
    return {
      token: response.accessToken,
      user: response.user,
    };
  },

  // ✅ Keep register simple
  register: async (data: RegisterPayload) => {
    const response = await apiRequest.post<any>(authEndpoints.register, data);
    return response;
  },
};
