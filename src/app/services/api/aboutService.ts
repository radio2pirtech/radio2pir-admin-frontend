import { apiRequest } from './api';
import { aboutEndpoints } from '../endpoints/aboutEndpoints';
import { ApiAbout } from '../../types/about';

// aboutService.ts
export const aboutService = {
  // Fetch about page data
  index: async (): Promise<ApiAbout> => {
    const response = await apiRequest.get<{ success: boolean; data: ApiAbout }>(
      aboutEndpoints.index
    );
    return response.data;
  },

  // Update about page data
  update: async (data: any): Promise<ApiAbout> => {
    // Handle FormData for file uploads
    const config = data instanceof FormData ? {
      headers: { 'Content-Type': 'multipart/form-data' }
    } : undefined;
    const response = await apiRequest.post<ApiAbout>(aboutEndpoints.update, data, config);
    return response;
  },
};
