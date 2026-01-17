export interface SocialLink {
  id?: string;
  platform: string;
  url: string;
  logo?: string | File;
}

export interface ContactInfo {
  address: string;
  mobile: string;
  email: string;
  socialLinks: SocialLink[];
}

export interface AboutData {
  id?: string;
  title: string;
  content: string;
  aboutImage?: string;
}

export interface ApiAbout {
  id?: number;
  title: string;
  content: string;
  about_image?: string;
  logo?: string;
  address: string;
  mobile: string | string[];
  email: string | string[];
  office_time?: string;
  experience?: string;
  satisfaction?: string;
  rating?: string;
  response?: string;
  social_links: SocialLink[];
  created_at?: string;
  updated_at?: string;
}

export interface AboutFormData extends AboutData {
  contactInfo: ContactInfo;
  aboutImageFile?: File;
}
