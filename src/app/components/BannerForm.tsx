"use client";

import { useState } from "react";
import { Sparkles, Monitor, Smartphone } from "lucide-react";
import ImageUpload from "./ImageUpload";

interface BannerFile {
  id: string;
  file: File;
  preview: string;
  device: "desktop" | "mobile";
}

interface BannerFormData {
  title: string;
  description: string;
  buttonText: string;
  link: string;
  desktopBanners: BannerFile[];
  mobileBanners: BannerFile[];
}

interface BannerFormProps {
  initialData?: Partial<BannerFormData>;
  onSubmit: (formData: FormData) => Promise<void>;
  isSubmitting?: boolean;
  submitButtonText?: string;
  title?: string;
}

export default function BannerForm({
  initialData = {},
  onSubmit,
  isSubmitting = false,
  submitButtonText = "Publish Campaign",
  title = "Create Banner Campaign"
}: BannerFormProps) {
  const [formData, setFormData] = useState<BannerFormData>({
    title: initialData.title || "",
    description: initialData.description || "",
    buttonText: initialData.buttonText || "",
    link: initialData.link || "",
    desktopBanners: initialData.desktopBanners || [],
    mobileBanners: initialData.mobileBanners || [],
  });

  const handleInputChange = (field: keyof Omit<BannerFormData, 'desktopBanners' | 'mobileBanners'>) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData(prev => ({
        ...prev,
        [field]: e.target.value
      }));
    };

  const handleDesktopImagesChange = (images: any[]) => {
    const bannerFiles: BannerFile[] = images.map(img => ({
      id: img.id,
      file: img.file,
      preview: img.preview,
      device: "desktop" as const,
    }));
    setFormData(prev => ({
      ...prev,
      desktopBanners: bannerFiles
    }));
  };

  const handleMobileImagesChange = (images: any[]) => {
    const bannerFiles: BannerFile[] = images.map(img => ({
      id: img.id,
      file: img.file,
      preview: img.preview,
      device: "mobile" as const,
    }));
    setFormData(prev => ({
      ...prev,
      mobileBanners: bannerFiles
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const allBanners = [...formData.desktopBanners, ...formData.mobileBanners];
    if (allBanners.length === 0) {
      alert("Please upload at least one banner");
      return;
    }

    try {
      const submitData = new FormData();

      // Add banner details (optional)
      if (formData.title) submitData.append("title", formData.title);
      if (formData.description) submitData.append("description", formData.description);
      if (formData.buttonText) submitData.append("buttonText", formData.buttonText);
      if (formData.link) submitData.append("link", formData.link);

      // Add banner files
      allBanners.forEach((banner, index) => {
        submitData.append(`banners[${index}][device]`, banner.device);
        submitData.append(`banners[${index}][image]`, banner.file);
      });

      await onSubmit(submitData);
    } catch (error) {
      console.error("Error submitting banner:", error);
      alert("Failed to submit banner. Please try again.");
    }
  };

  const totalBanners = formData.desktopBanners.length + formData.mobileBanners.length;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Banner Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Banner Details</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Title (Optional)
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={handleInputChange('title')}
              placeholder="Banner campaign title"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Button Text (Optional)
            </label>
            <input
              type="text"
              value={formData.buttonText}
              onChange={handleInputChange('buttonText')}
              placeholder="e.g., Shop Now"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              value={formData.description}
              onChange={handleInputChange('description')}
              placeholder="Banner description"
              rows={3}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Link URL (Optional)
            </label>
            <input
              type="url"
              value={formData.link}
              onChange={handleInputChange('link')}
              placeholder="https://example.com"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
      </div>

      {/* Desktop Banner Upload */}
      <div>
        <ImageUpload
          label={`Desktop Banners (${formData.desktopBanners.length})`}
          description="Recommended size: 1440×600px"
          multiple={true}
          accept="image/*"
          onImagesChange={handleDesktopImagesChange}
          initialImages={formData.desktopBanners.map(b => ({
            id: b.id,
            file: b.file,
            preview: b.preview,
            name: b.file.name,
            size: b.file.size,
          }))}
        />
      </div>

      {/* Mobile Banner Upload */}
      <div>
        <ImageUpload
          label={`Mobile Banners (${formData.mobileBanners.length})`}
          description="Recommended size: 375×667px"
          multiple={true}
          accept="image/*"
          onImagesChange={handleMobileImagesChange}
          initialImages={formData.mobileBanners.map(b => ({
            id: b.id,
            file: b.file,
            preview: b.preview,
            name: b.file.name,
            size: b.file.size,
          }))}
        />
      </div>

      {/* Summary & Submit */}
      <div className="space-y-4">
        <div className="bg-slate-50 rounded-lg p-4">
          <h4 className="font-semibold text-slate-900 mb-2">Campaign Summary</h4>
          <div className="flex gap-6 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <Monitor size={16} />
              Desktop: {formData.desktopBanners.length} banners
            </span>
            <span className="flex items-center gap-2">
              <Smartphone size={16} />
              Mobile: {formData.mobileBanners.length} banners
            </span>
            <span>Total: {totalBanners} banners</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || totalBanners === 0}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Sparkles size={16} />
          {isSubmitting ? "Publishing..." : `${submitButtonText} (${totalBanners} banner${totalBanners !== 1 ? 's' : ''})`}
        </button>
      </div>
    </form>
  );
}
