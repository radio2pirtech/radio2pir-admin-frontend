import { apiRequest } from './api';
import { bannerEndpoints } from '../endpoints/bannerEndpoints';

interface Banner {
  id: string;
  heading: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  size: 'desktop' | 'mobile';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export const bannerService = {
  // Fetch list of banners
  list: async (): Promise<Banner[]> => {
    const response = await apiRequest.get<Banner[]>(bannerEndpoints.list);
    return response;
  },
    // Fetch banner details by ID
  details: async (id: string): Promise<Banner> => {
    const response = await apiRequest.get<Banner>(`${bannerEndpoints.details}/${id}`);
    return response;
  },

    // Create a new banner
    create: async (data: any): Promise<Banner> => {
    const response = await apiRequest.post<Banner>(bannerEndpoints.create, data);
    return response;
  }
    ,
    // Update an existing banner
    update: async (id: string, data: any): Promise<Banner> => {
    const response = await apiRequest.put<Banner>(`${bannerEndpoints.update}/${id}`, data);
    return response;
  }
};