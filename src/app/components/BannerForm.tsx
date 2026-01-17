"use client";

import React, { useState } from "react";
import { Sparkles, Trash2, Plus, Image as ImageIcon, Smartphone, Monitor } from "lucide-react";
import Image from "next/image";
import ImageUpload from "./ImageUpload";

/* ---------- Types ---------- */

interface BannerImage {
  file: File;
  preview: string;
}

interface BannerGroup {
  id: string;
  heading?: string;
  description?: string;
  buttonText?: string;
  button_link?: string;
  desktopImage?: BannerImage;
  mobileImage?: BannerImage;
}

interface BannerFormProps {
  onSubmit: (formData: FormData) => Promise<void>;
  isSubmitting?: boolean;
  submitButtonText?: string;
  initialData?: any; // For editing existing banners
  onDelete?: () => void; // For deleting existing banners
  onDeleteImage?: (type: 'desktop' | 'mobile') => void; // For deleting specific images
}

/* ---------- Component ---------- */

export default function BannerForm({
  onSubmit,
  isSubmitting = false,
  submitButtonText = "Publish Campaign",
  initialData,
  onDelete,
  onDeleteImage,
}: BannerFormProps) {
  const [banners, setBanners] = useState<BannerGroup[]>(() => {
    console.log("Initial Data:", initialData);
    if (initialData) {
      // For editing: populate with existing banner data
      return [{
        id: crypto.randomUUID(),
        heading: initialData.heading,
        description: initialData.description,
        buttonText: initialData.button_text,
        button_link: initialData.button_link,
        // Note: Images would need to be handled differently for editing
        // For now, we'll leave them empty and let user re-upload if needed
      }];
    }
    // For creating: start with empty banner
    return [{ id: crypto.randomUUID() }];
  });

  /* ---------- Helpers ---------- */

  const addBanner = () => {
    setBanners((prev) => [
      ...prev,
      { id: crypto.randomUUID() },
    ]);
  };

  const removeBanner = (index: number) => {
    const copy = [...banners];
    copy.splice(index, 1);
    setBanners(copy);
  };

  const updateBanner = (
    index: number,
    field: keyof BannerGroup,
    value: BannerGroup[keyof BannerGroup]
  ) => {
    const copy = [...banners];
    copy[index] = { ...copy[index], [field]: value };
    setBanners(copy);
  };

  /* ---------- Validation ---------- */

  const validateBanner = (banner: BannerGroup): string[] => {
    const errors: string[] = [];

    if (banner.button_link && !banner.button_link.match(/^https?:\/\/.+/)) {
      errors.push("Call-to-Action Link must be a valid URL starting with http:// or https://");
    }

    // For editing, don't require new images since they might already exist
    // For creating, require at least one image
    if (!initialData && !banner.desktopImage && !banner.mobileImage) {
      errors.push("At least one image (desktop or mobile) is required");
    }

    return errors;
  };

  /* ---------- Submit ---------- */

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!banners.length) {
    alert("Please add at least one banner");
    return;
  }

  const formData = new FormData();

  banners.forEach((banner, index) => {
    /** ✅ REQUIRED FOR UPDATE */
    if (initialData?.id) {
      formData.append(`banners[${index}][id]`, String(initialData.id));
    }

    /** ✅ TEXT FIELDS */
    if (banner.heading?.trim()) {
      formData.append(`banners[${index}][heading]`, banner.heading.trim());
    }

    if (banner.description?.trim()) {
      formData.append(
        `banners[${index}][description]`,
        banner.description.trim()
      );
    }

    if (banner.buttonText?.trim()) {
      formData.append(
        `banners[${index}][button_text]`,
        banner.buttonText.trim()
      );
    }

    if (banner.button_link?.trim()) {
      formData.append(
        `banners[${index}][button_link]`,
        banner.button_link.trim()
      );
    }

    /** ✅ IMAGES (ONLY IF USER SELECTED FILE) */
    if (banner.desktopImage?.file instanceof File) {
      formData.append(
        `banners[${index}][desktop_image]`,
        banner.desktopImage.file
      );
    }

    if (banner.mobileImage?.file instanceof File) {
      formData.append(
        `banners[${index}][mobile_image]`,
        banner.mobileImage.file
      );
    }
  });

  await onSubmit(formData);
};


  /* ---------- UI ---------- */

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {initialData ? "Edit Campaign" : "Create Campaign"}
            </h1>
            <p className="text-gray-600 mt-1">
              {initialData ? "Update your promotional banner" : "Add promotional banners to your campaign"}
            </p>
          </div>
        </div>
      </div>

      {/* Add Banner Button */}
      {!initialData && (
      <div>
        <button
          type="button"
          onClick={addBanner}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors"
        >
          <Plus size={18} />
          Add Banner
        </button>
      </div>

       )}

      {/* Banner List */}
      <div className="space-y-6">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className="bg-white border border-gray-200 rounded-lg p-6 space-y-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center font-bold">
                  {index + 1}
                </div>
              </div>

              {banners.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBanner(index)}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              )}
            </div>

            {/* Banner Details */}
            <div className="space-y-6">
              {/* Text Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Heading <span className="text-gray-500">(optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter banner heading"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      value={banner.heading || ""}
                      onChange={(e) =>
                        updateBanner(index, "heading", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Description <span className="text-gray-500">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Enter banner description"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg resize-none  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      value={banner.description || ""}
                      onChange={(e) =>
                        updateBanner(index, "description", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Button Text <span className="text-gray-500">(optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter call-to-action text"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      value={banner.buttonText || ""}
                      onChange={(e) =>
                        updateBanner(index, "buttonText", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Button Link <span className="text-gray-500">(optional)</span>
                    </label>
                    <input
                      type="url"
                      placeholder="https://example.com"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      value={banner.button_link || ""}
                      onChange={(e) =>
                        updateBanner(index, "button_link", e.target.value)
                      }
                    />
                    {banner.button_link && !banner.button_link.match(/^https?:\/\/.+/) && (
                      <p className="mt-1.5 text-sm text-red-600">
                        URL must start with http:// or https://
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Images Section */}
              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                  <ImageIcon className="text-gray-600" size={18} />
                  <h4 className="font-medium text-gray-900">Banner Images</h4>
                  {!initialData && <span className="text-sm text-red-500">* At least one required</span>}
                  {initialData && <span className="text-sm text-gray-500">(optional - re-upload to change)</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Monitor size={16} />
                      <label className="text-sm font-medium">Desktop Banner</label>
                    </div>
                    <ImageUpload
                      key={`desktop-${banner.id}`}
                      id={`desktop-${banner.id}`}
                      label=""
                      multiple={false}
                      onImagesChange={(imgs) => {
                        const imageData = imgs && imgs.length > 0 && imgs[0].file
                          ? { file: imgs[0].file, preview: imgs[0].preview }
                          : undefined;
                        updateBanner(index, "desktopImage", imageData);
                      }}
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Smartphone size={16} />
                      <label className="text-sm font-medium">Mobile Banner</label>
                    </div>
                    <ImageUpload
                      key={`mobile-${banner.id}`}
                      id={`mobile-${banner.id}`}
                      label=""
                      multiple={false}
                      onImagesChange={(imgs) => {
                        const imageData = imgs && imgs.length > 0 && imgs[0].file
                          ? { file: imgs[0].file, preview: imgs[0].preview }
                          : undefined;
                        updateBanner(index, "mobileImage", imageData);
                      }}
                    />
                  </div>
                </div>

                                {/* Show existing images when editing */}
                {initialData && (initialData.desktop_image_url || initialData.mobile_image_url) && (
                  <div className="mb-6 mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h5 className="text-sm font-medium text-blue-900 mb-3">Current Images</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {initialData.desktop_image_url && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-blue-700">
                              <Monitor size={14} />
                              <span className="text-sm font-medium">Desktop Image</span>
                            </div>
                            {onDeleteImage && (
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteImage('desktop');
                                }}
                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                                title="Delete desktop image"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                          <div className="relative">
                            <Image
                              src={initialData.desktop_image_url}
                              alt="Current desktop banner"
                              width={200}
                              height={100}
                              className="w-full h-24 object-cover rounded border border-blue-300"
                              unoptimized={initialData.desktop_image_url.startsWith('http://localhost')}
                            />
                          </div>
                        </div>
                      )}

                      {initialData.mobile_image_url && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-blue-700">
                              <Smartphone size={14} />
                              <span className="text-sm font-medium">Mobile Image</span>
                            </div>
                            {onDeleteImage && (
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteImage('mobile');
                                }}
                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                                title="Delete mobile image"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                          <div className="relative">
                            <Image
                              src={initialData.mobile_image_url}
                              alt="Current mobile banner"
                              width={200}
                              height={100}
                              className="w-full h-24 object-cover rounded border border-blue-300"
                              unoptimized={initialData.mobile_image_url.startsWith('http://localhost')}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-blue-600 mt-2">
                      Upload new images below to replace the current ones
                    </p>
                  </div>
                )}

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="pt-6 border-t border-gray-200">
        <button
          type="submit"
          disabled={isSubmitting || !banners.length}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Sparkles size={16} />
          {isSubmitting ? "Publishing..." : submitButtonText}
        </button>
        <p className="text-sm text-gray-500 mt-2">
          {banners.length} banner{banners.length !== 1 ? 's' : ''} ready to publish
        </p>
      </div>
    </form>
  );
}
