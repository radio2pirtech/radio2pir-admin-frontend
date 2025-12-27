"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import BannerForm from "@/app/components/BannerForm";
import PageHeader from "@/app/components/PageHeader";
import { bannerService } from "@/app/services/api/bannerService";

export default function EditBannerPage() {
  const router = useRouter();
  const params = useParams();
  const bannerId = params.id as string;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      // Add banner ID for update
      formData.append("id", bannerId);

      const response = await bannerService.update(bannerId, formData);
      if (response) {
        router.push("/admin/banner");
      } else {
        throw new Error("Failed to update banner");
      }
    } catch (error) {
      console.error("Error updating banner:", error);
      alert("Failed to update banner. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
            submitButtonText="Update Campaign"
          />
        </div>
      </main>
    </div>
  );
}
