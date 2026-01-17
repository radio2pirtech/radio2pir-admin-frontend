import { apiRequest } from './api';
import { videoPodcastEndpoints } from '../endpoints/videoPodcastEndpoints';

interface VideoPodcast {
  id: number;
  title: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  date: string;
  duration?: string;
  isFavorite?: boolean;
}

export const videoPodcastService = {
  // Fetch list of video podcasts
  list: async (): Promise<VideoPodcast[]> => {
    const response = await apiRequest.get<VideoPodcast[]>(videoPodcastEndpoints.list);
    return response;
  },
  // Fetch video podcast details by ID
  details: async (id: string): Promise<VideoPodcast> => {
    const response = await apiRequest.get<VideoPodcast>(`${videoPodcastEndpoints.details}/${id}`);
    return response;
  },
  // Create a new video podcast
  create: async (data: any): Promise<VideoPodcast> => {
    // Handle FormData for consistency with other services
    const config = data instanceof FormData ? {
      headers: { 'Content-Type': 'multipart/form-data' }
    } : undefined;
    const response = await apiRequest.post<VideoPodcast>(videoPodcastEndpoints.create, data, config);
    return response;
  },
  // Update an existing video podcast
  update: async (id: string, data: any): Promise<VideoPodcast> => {
    // Handle FormData for consistency with other services
    const config = data instanceof FormData ? {
      headers: { 'Content-Type': 'multipart/form-data' }
    } : undefined;
    const response = await apiRequest.put<VideoPodcast>(`${videoPodcastEndpoints.update}/${id}`, data, config);
    return response;
  }
};
