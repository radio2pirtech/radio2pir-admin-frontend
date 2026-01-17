import { apiRequest } from './api';
import { bannerEndpoints } from '../endpoints/bannerEndpoints';
import { ApiBanner } from '../../types/banner';

// bannerService.ts
export const bannerService = {
  list: async (): Promise<ApiBanner[]> => {
    const response = await apiRequest.get<{ success: boolean; data: ApiBanner[] }>(
      bannerEndpoints.list
    );
    return response.data; // ✅ UNWRAP HERE
  },

    // Fetch banner details by ID
  details: async (id: string): Promise<ApiBanner> => {
    const response = await apiRequest.get<{ success: boolean; data: ApiBanner }>(`${bannerEndpoints.show}/${id}`);
    return response.data;
  },

    // Create a new banner
    create: async (data: any): Promise<ApiBanner> => {
    // Handle FormData for file uploads
    const config = data instanceof FormData ? {
      headers: { 'Content-Type': 'multipart/form-data' }
    } : undefined;
    const response = await apiRequest.post<ApiBanner>(bannerEndpoints.create, data, config);
    return response;
  }
    ,
    // Update an existing banner
    update: async (id: string, data: any): Promise<ApiBanner> => {
    // Handle FormData for file uploads
    const config = data instanceof FormData ? {
      headers: { 'Content-Type': 'multipart/form-data' }
    } : undefined;
    const response = await apiRequest.post<ApiBanner>(`${bannerEndpoints.update}/${id}`, data, config);
    return response;
  },

    // Delete a banner
    delete: async (id: string): Promise<ApiBanner> => {
    const response = await apiRequest.delete<ApiBanner>(`${bannerEndpoints.deleteDetails}`, {
      data: { id }
    });
    return response;
  },
    deleteBanner: async (id: string, type?: 'desktop' | 'mobile'): Promise<ApiBanner> => {
    const response = await apiRequest.delete<ApiBanner>(`${bannerEndpoints.deleteBanner}`, {
      data: { id, type }
    });
    return response;
  }
};
