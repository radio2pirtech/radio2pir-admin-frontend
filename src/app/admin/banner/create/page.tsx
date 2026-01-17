"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BannerForm from "@/app/components/BannerForm";
import PageHeader from "@/app/components/PageHeader";
import { bannerService } from "@/app/services/api/bannerService";
import toast from "react-hot-toast";

export default function NewBannerPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await bannerService.create(formData);
      if (response) {
        toast.success("Banner uploaded successfully");
        router.push("/admin/banner");
      } else {
        throw new Error("Failed to create banner");
      }
    } catch (error) {
      console.error("Error submitting banner:", error);
      alert("Failed to create banner. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader
        title="Create Banner Campaign"
        backButtonAction={() => router.push("/admin/banner")}
      />

        <div className="bg-white rounded-lg border border-slate-200 p-6 mt-6">
          <BannerForm
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitButtonText="Publish Campaign"
          />
        </div>
    </div>
  );
}
