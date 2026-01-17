"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import VideoPodcastForm from "@/app/components/VideoPodcastForm";
import PageHeader from "@/app/components/PageHeader";
import { videoPodcastService } from "@/app/services/api/videoPodcastService";

export default function NewVideoPodcastPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await videoPodcastService.create(formData);
      if (response) {
        router.push("/admin/video-podcast");
      } else {
        throw new Error("Failed to create video podcast");
      }
    } catch (error) {
      console.error("Error submitting video podcast:", error);
      alert("Failed to create video podcast. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader
        title="Create Video Podcast"
        backButtonAction={() => router.push("/admin/video-podcast")}
      />

      <div className="bg-white rounded-lg border border-slate-200 p-6 mt-6">
        <VideoPodcastForm
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitButtonText="Create Video Podcast"
        />
      </div>
    </div>
  );
}
