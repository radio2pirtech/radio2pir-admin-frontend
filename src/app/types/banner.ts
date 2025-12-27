export type BannerSize = 'desktop' | 'mobile';

export interface Banner {
  id: string;
  heading: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  size: BannerSize;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type BannerFormData = Omit<Banner, 'id' | 'createdAt' | 'updatedAt'> & {
  imageFile?: File;
};