"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import BannerForm from "@/app/components/BannerForm";
import PageHeader from "@/app/components/PageHeader";
import { bannerService } from "@/app/services/api/bannerService";
import { useGetBannerById } from "@/app/Hooks/useGetBannerById";
import { showToast } from "@/app/lib/toast";

export default function EditBannerPage() {
  const router = useRouter();
  const params = useParams();
  const bannerId = params.id as string;

  const { banner, isLoading, isError } = useGetBannerById(bannerId);
  const [isSubmitting, setIsSubmitting] = useState(false);
  

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await bannerService.update(bannerId, formData);
      if (response) {
        showToast.success("Banner updated successfully");
        router.push("/admin/banner");
      } else {
        throw new Error("Failed to update banner");
      }
    } catch (error) {
      console.error("Error updating banner:", error);
      showToast.error("Failed to update banner. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      // Determine the type based on which image exists
      await bannerService.delete(bannerId);
      showToast.success('Banner deleted successfully');
      router.push('/admin/banner');
    } catch (error) {
      console.error('Failed to delete banner:', error);
      showToast.error('Failed to delete banner. Please try again.');
    }
  };

  const handleDeleteImage = async (type: 'desktop' | 'mobile') => {
    try {
      // Determine the type based on which image exists
      await bannerService.deleteBanner(bannerId, type);
      showToast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} image deleted successfully`);
      // Refresh the banner data to reflect the changes
      window.location.reload();
    } catch (error) {
      console.error(`Failed to delete ${type} image:`, error);
      showToast.error(`Failed to delete ${type} image. Please try again.`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading banner data...</p>
        </div>
      </div>
    );
  }

  if (isError || !banner) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Banner not found or failed to load</p>
          <button
            onClick={() => router.push("/admin/banner")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Banners
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader
        title="Edit Banner Campaign"
        backButtonAction={() => router.push("/admin/banner")}
      />

      {/* Main Content */}
      <main className="p-6">
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <BannerForm
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitButtonText="Update"
            initialData={banner}
            onDelete={handleDelete}
            onDeleteImage={handleDeleteImage}
          />
        </div>
      </main>
    </div>
  );
}
