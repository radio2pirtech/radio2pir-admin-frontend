"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import VideoPodcastForm from "@/app/components/VideoPodcastForm";
import PageHeader from "@/app/components/PageHeader";
import { videoPodcastService } from "@/app/services/api/videoPodcastService";

export default function EditVideoPodcastPage() {
  const router = useRouter();
  const params = useParams();
  const videoPodcastId = params.id as string;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [initialData, setInitialData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVideoPodcast = async () => {
      try {
        const data = await videoPodcastService.details(videoPodcastId);
        setInitialData({
          title: data.title,
          youtubeUrl: data.youtubeUrl,
          thumbnailUrl: data.thumbnailUrl,
          duration: data.duration || "",
          isFavorite: data.isFavorite || false,
        });
      } catch (error) {
        console.error("Error loading video podcast:", error);
        alert("Failed to load video podcast data");
        router.push("/admin/video-podcast");
      } finally {
        setLoading(false);
      }
    };

    if (videoPodcastId) {
      loadVideoPodcast();
    }
  }, [videoPodcastId, router]);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await videoPodcastService.update(videoPodcastId, formData);
      if (response) {
        router.push("/admin/video-podcast");
      } else {
        throw new Error("Failed to update video podcast");
      }
    } catch (error) {
      console.error("Error updating video podcast:", error);
      alert("Failed to update video podcast. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading video podcast...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader
        title="Edit Video Podcast"
        backButtonAction={() => router.push("/admin/video-podcast")}
      />

      <div className="bg-white rounded-lg border border-slate-200 p-6 mt-6">
        <VideoPodcastForm
          initialData={initialData}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitButtonText="Update Video Podcast"
        />
      </div>
    </div>
  );
}
