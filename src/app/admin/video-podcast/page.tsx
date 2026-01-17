"use client";

import { useState, useRef, ChangeEvent } from "react";
import { Upload, Edit2, Trash2, Link, Copy, Check, Plus, X, Eye, Calendar, Video, Play, Star, Youtube } from "lucide-react";

interface VideoPodcast {
  id: number;
  title: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  date: string;
  duration?: string;
  isFavorite?: boolean;
}

export default function VideoPodcastPage() {
  const [videoPodcasts, setVideoPodcasts] = useState<VideoPodcast[]>([
    {
      id: 1,
      title: "Tech Talk Episode 1",
      youtubeUrl: "https://youtu.be/swZ25Ad_qP0?si=u4LhLgF1Fn7F-MB2",
      thumbnailUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&h=300&fit=crop",
      date: "2024-01-15",
      duration: "45:23",
      isFavorite: true
    },
    {
      id: 2,
      title: "Business Insights",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      thumbnailUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop",
      date: "2024-01-16",
      duration: "32:15",
      isFavorite: false
    },
    {
      id: 3,
      title: "Creative Minds",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      thumbnailUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500&h=300&fit=crop",
      date: "2024-01-17",
      duration: "28:45",
      isFavorite: true
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showCopied, setShowCopied] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const titleRef = useRef<HTMLInputElement>(null);
  const youtubeUrlRef = useRef<HTMLInputElement>(null);
  const thumbnailUrlRef = useRef<HTMLInputElement>(null);

  const [thumbnailUrl, setThumbnailUrl] = useState("");

  const getYouTubeVideoId = (url: string): string | null => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const getYouTubeEmbedUrl = (url: string): string => {
    const videoId = getYouTubeVideoId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url;
  };

  const toggleVideoPlay = (id: number): void => {
    if (playingVideoId === id) {
      setPlayingVideoId(null);
    } else {
      setPlayingVideoId(id);
    }
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }

    setIsUploading(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      setThumbnailUrl(reader.result as string);
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    if (titleRef.current) titleRef.current.value = "";
    if (youtubeUrlRef.current) youtubeUrlRef.current.value = "";
    if (thumbnailUrlRef.current) thumbnailUrlRef.current.value = "";
    setThumbnailUrl("");
  };

  const onSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    setIsSubmitting(true);

    const title = titleRef.current?.value || "";
    const youtubeUrl = youtubeUrlRef.current?.value || "";
    const thumbnailUrlValue = thumbnailUrlRef.current?.value || thumbnailUrl;

    const newPodcast: VideoPodcast = {
      id: editingIndex !== null ? videoPodcasts[editingIndex].id : Date.now(),
      title: title.trim(),
      youtubeUrl: youtubeUrl,
      thumbnailUrl: thumbnailUrlValue,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      duration: "00:00", // Will be calculated when video loads
      isFavorite: editingIndex !== null ? videoPodcasts[editingIndex].isFavorite : false
    };

    if (editingIndex !== null) {
      const updatedPodcasts = [...videoPodcasts];
      updatedPodcasts[editingIndex] = newPodcast;
      setVideoPodcasts(updatedPodcasts);
    } else {
      setVideoPodcasts([newPodcast, ...videoPodcasts]);
    }

    resetForm();
    setEditingIndex(null);
    setIsModalOpen(false);
    setIsSubmitting(false);
  };

  const handleEdit = (index: number): void => {
    const podcast = videoPodcasts[index];
    setTimeout(() => {
      if (titleRef.current) titleRef.current.value = podcast.title;
      if (youtubeUrlRef.current) youtubeUrlRef.current.value = podcast.youtubeUrl;
      if (thumbnailUrlRef.current) thumbnailUrlRef.current.value = podcast.thumbnailUrl;
      setThumbnailUrl(podcast.thumbnailUrl);
    });
    setEditingIndex(index);
    setIsModalOpen(true);
  };

  const handleDelete = (index: number): void => {
    if (window.confirm('Are you sure you want to delete this video podcast?')) {
      setVideoPodcasts(videoPodcasts.filter((_, i) => i !== index));
    }
  };

  const toggleFavorite = (index: number): void => {
    const updatedPodcasts = [...videoPodcasts];
    updatedPodcasts[index].isFavorite = !updatedPodcasts[index].isFavorite;
    setVideoPodcasts(updatedPodcasts);
  };

  const handleCopy = (index: number): void => {
    navigator.clipboard.writeText(JSON.stringify(videoPodcasts[index], null, 2));
    setShowCopied(index);
    setTimeout(() => setShowCopied(null), 2000);
  };

  const triggerFileInput = (): void => {
    fileInputRef.current?.click();
  };

  const Modal = () => {
    if (!isModalOpen) return null;

    return (
      <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingIndex !== null ? 'Edit Video Podcast' : 'New Video Podcast'}
                </h2>
              </div>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                  setEditingIndex(null);
                }}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Form - All content including buttons inside form */}
          <form onSubmit={onSubmit} className="p-6 space-y-6">
            {/* Title */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">Title</label>
                <span className="text-xs text-gray-500">{titleRef.current?.value?.length || 0}/100</span>
              </div>
              <input
                ref={titleRef}
                type="text"
                maxLength={100}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none outline-none transition"
                placeholder="Enter video podcast title"
              />
            </div>

            {/* YouTube URL */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">YouTube Link</label>
              <input
                ref={youtubeUrlRef}
                type="url"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none outline-none transition"
                placeholder="Enter YouTube URL"
              />
            </div>

            {/* Thumbnail Upload */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-3 block">Thumbnail</label>

              {/* Upload Area */}
              <div
                className={`mb-4 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                  thumbnailUrl
                    ? 'border-green-400 bg-green-50'
                    : isUploading
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onClick={triggerFileInput}
              >
                {isUploading ? (
                  <div className="p-10 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-2 border-blue-500 border-t-transparent mx-auto mb-4"></div>
                    <p className="text-gray-700 font-medium">Uploading image...</p>
                    <p className="text-gray-500 text-sm mt-1">Please wait</p>
                  </div>
                ) : thumbnailUrl ? (
                  <div className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                        <img
                          src={thumbnailUrl}
                          alt="Thumbnail Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-green-600 font-medium">Thumbnail uploaded</p>
                        <p className="text-gray-500 text-sm mt-1">Click to change thumbnail</p>
                      </div>
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Check className="w-5 h-5 text-green-600" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-10 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-700 font-medium mb-2">Upload thumbnail</p>
                    <p className="text-gray-500 text-sm">PNG, JPG, GIF up to 5MB</p>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              {/* Thumbnail URL Input */}
              <input
                ref={thumbnailUrlRef}
                type="url"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none outline-none transition"
                placeholder="Or paste thumbnail URL"
              />
            </div>

            {/* Action Buttons - Now inside the form */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                  setEditingIndex(null);
                }}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isUploading || isSubmitting}
                className="flex-1 px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {editingIndex !== null ? 'Update Video Podcast' : 'Create Video Podcast'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Video Podcast Manager</h1>
            <button
              onClick={() => setIsModalOpen(true)}
              className=" bg-black text-white text-sm font-semibold px-6 py-3 rounded-xl transition flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Add New Video Podcast
            </button>
          </div>
          <p className="text-gray-600 mt-2">Create and manage your YouTube video podcasts</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoPodcasts.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-3xl mb-6">
                <Video className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No Video Podcasts Yet</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-8">
                Start by creating your first video podcast. Add YouTube URLs and thumbnails to organize your content.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-blue-700 transition"
              >
                Create First Video Podcast
              </button>
            </div>
          ) : (
            videoPodcasts.map((podcast, index) => (
              <div
                key={podcast.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative">
                  {playingVideoId === podcast.id ? (
                    <iframe
                      src={getYouTubeEmbedUrl(podcast.youtubeUrl)}
                      className="w-full h-48"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={podcast.title}
                    />
                  ) : (
                    <>
                      <img
                        src={podcast.thumbnailUrl}
                        alt={podcast.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => toggleVideoPlay(podcast.id)}
                          className="bg-white/90 rounded-full p-4 hover:bg-white transition-colors"
                        >
                          <Play className="w-8 h-8 text-blue-600" />
                        </button>
                      </div>
                    </>
                  )}
                  <button
                    onClick={() => toggleFavorite(index)}
                    className="absolute top-3 right-3 bg-white/90 p-2 rounded-full shadow-md hover:shadow-lg transition"
                  >
                    <Star className={`w-4 h-4 ${podcast.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400 hover:text-yellow-500'}`} />
                  </button>
                  {playingVideoId === podcast.id && (
                    <button
                      onClick={() => setPlayingVideoId(null)}
                      className="absolute top-3 left-3 bg-black/60 text-white p-2 rounded-full shadow-md hover:shadow-lg transition"
                      title="Stop video"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-900 text-lg pr-2">{podcast.title}</h3>
                    <div className="flex items-center gap-1 text-gray-500 text-xs whitespace-nowrap">
                      <Calendar className="w-3 h-3" />
                      {podcast.date}
                    </div>
                  </div>

                  <div className="flex justify-end items-center pt-4 border-t border-gray-100">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {videoPodcasts.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-gray-600">Showing {videoPodcasts.length} video podcasts</p>
          </div>
        )}
      </div>

      <Modal />
    </div>
  );
}
