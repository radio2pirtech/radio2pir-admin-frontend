

// types/banner-api.ts
export interface ApiBanner {
  id: number;
  heading: string;
  description: string;
  button_text: string | null;
  button_link: string | null;
  desktop_image_url: string;
  mobile_image_url: string;
  created_at: string;
}

export type BannerSize = "desktop" | "mobile";

export interface Banner {
  id: number;
  heading: string;
  description: string;
  button_text: string;
  button_link: string;
  imageUrl: string;
  size: BannerSize;
  isActive: boolean;
  createdAt: Date;
  updatedAt?: Date;
}


export type BannerFormData = Omit<Banner, 'id' | 'createdAt' | 'updatedAt'> & {
  imageFile?: File;
};