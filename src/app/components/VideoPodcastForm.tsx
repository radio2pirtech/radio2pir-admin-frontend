"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Video, Upload } from "lucide-react";

interface VideoPodcastFormData {
  title: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  duration: string;
  isFavorite: boolean;
}

interface VideoPodcastFormProps {
  initialData?: Partial<VideoPodcastFormData>;
  onSubmit: (formData: FormData) => Promise<void>;
  isSubmitting?: boolean;
  submitButtonText?: string;
  title?: string;
}

export default function VideoPodcastForm({
  initialData = {},
  onSubmit,
  isSubmitting = false,
  submitButtonText = "Create Video Podcast",
  title = "Create Video Podcast"
}: VideoPodcastFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<VideoPodcastFormData>({
    defaultValues: {
      title: initialData.title || "",
      youtubeUrl: initialData.youtubeUrl || "",
      thumbnailUrl: initialData.thumbnailUrl || "",
      duration: initialData.duration || "",
      isFavorite: initialData.isFavorite || false,
    }
  });

  const onFormSubmit = async (data: VideoPodcastFormData) => {
    if (!data.title.trim()) {
      alert("Please enter a title");
      return;
    }

    if (!data.youtubeUrl.trim()) {
      alert("Please enter a YouTube URL");
      return;
    }

    try {
      const submitData = new FormData();

      submitData.append("title", data.title);
      submitData.append("youtubeUrl", data.youtubeUrl);
      submitData.append("thumbnailUrl", data.thumbnailUrl);
      submitData.append("duration", data.duration);
      submitData.append("isFavorite", data.isFavorite.toString());

      await onSubmit(submitData);
    } catch (error) {
      console.error("Error submitting video podcast:", error);
      alert("Failed to submit video podcast. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      {/* Video Podcast Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Video Podcast Details</h3>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Title *
          </label>
          <input
            type="text"
            {...register("title", { required: "Title is required" })}
            placeholder="Enter video podcast title"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500  focus:ring-blue-100"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            YouTube URL *
          </label>
          <input
            type="url"
            {...register("youtubeUrl", { required: "YouTube URL is required" })}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500  focus:ring-blue-100"
          />
          {errors.youtubeUrl && <p className="text-red-500 text-sm mt-1">{errors.youtubeUrl.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Thumbnail URL
            </label>
            <input
              type="url"
              {...register("thumbnailUrl")}
              placeholder="https://example.com/thumbnail.jpg"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500  focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Duration
            </label>
            <input
              type="text"
              {...register("duration")}
              placeholder="e.g., 45:23"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500  focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="isFavorite"
            {...register("isFavorite")}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
          />
          <label htmlFor="isFavorite" className="ml-2 block text-sm text-slate-700">
            Mark as favorite
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Video size={16} />
          {isSubmitting ? "Saving..." : submitButtonText}
        </button>
      </div>
    </form>
  );
}
