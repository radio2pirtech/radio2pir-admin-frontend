"use client";

import { useState, useRef, ChangeEvent } from "react";
import { Upload, Edit2, Trash2, Link, Copy, Check, Plus, X, Eye, Calendar, Image as ImageIcon, Star } from "lucide-react";

interface Card {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  tags?: string[];
  isFavorite?: boolean;
}

interface CardFormData {
  title: string;
  description: string;
  imageUrl: string;
  tags: string;
}

export default function BoardPage() {
  const [cards, setCards] = useState<Card[]>([
    {
      id: 1,
      title: "Beautiful Sunset",
      description: "A breathtaking sunset over the mountains with vibrant colors painting the sky",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
      date: "2024-01-15",
      tags: ["Nature", "Landscape"],
      isFavorite: true
    },
    {
      id: 2,
      title: "City Lights",
      description: "Urban landscape at night with glowing lights and modern architecture",
      imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=300&fit=crop",
      date: "2024-01-16",
      tags: ["Urban", "Night"],
      isFavorite: false
    },
    {
      id: 3,
      title: "Mountain Adventure",
      description: "Adventurous hike through scenic mountain trails with breathtaking views",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
      date: "2024-01-17",
      tags: ["Adventure", "Travel"],
      isFavorite: true
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showCopied, setShowCopied] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const imageUrlRef = useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = useState("");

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
      setImageUrl(reader.result as string);
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    if (titleRef.current) titleRef.current.value = "";
    if (descriptionRef.current) descriptionRef.current.value = "";
    if (imageUrlRef.current) imageUrlRef.current.value = "";
    setImageUrl("");
  };

  const onSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    setIsSubmitting(true);

    const title = titleRef.current?.value || "";
    const description = descriptionRef.current?.value || "";
    const imageUrlValue = imageUrlRef.current?.value || imageUrl;

    const tagArray = (imageUrlRef.current?.value || "").split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag.length > 0);

    const newCard: Card = {
      id: editingIndex !== null ? cards[editingIndex].id : Date.now(),
      title: title.trim(),
      description: description.trim(),
      imageUrl: imageUrlValue,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      tags: tagArray,
      isFavorite: editingIndex !== null ? cards[editingIndex].isFavorite : false
    };

    if (editingIndex !== null) {
      const updatedCards = [...cards];
      updatedCards[editingIndex] = newCard;
      setCards(updatedCards);
    } else {
      setCards([newCard, ...cards]);
    }

    resetForm();
    setEditingIndex(null);
    setIsModalOpen(false);
    setIsSubmitting(false);
  };

  const handleEdit = (index: number): void => {
    const card = cards[index];
    setTimeout(() => {
      if (titleRef.current) titleRef.current.value = card.title;
      if (descriptionRef.current) descriptionRef.current.value = card.description;
      if (imageUrlRef.current) imageUrlRef.current.value = card.imageUrl;
      setImageUrl(card.imageUrl);
    });
    setEditingIndex(index);
    setIsModalOpen(true);
  };

  const handleDelete = (index: number): void => {
    if (window.confirm('Are you sure you want to delete this card?')) {
      setCards(cards.filter((_, i) => i !== index));
      if (editingIndex === index) {
        resetForm();
        setEditingIndex(null);
        setIsModalOpen(false);
      }
    }
  };

  const toggleFavorite = (index: number): void => {
    const updatedCards = [...cards];
    updatedCards[index].isFavorite = !updatedCards[index].isFavorite;
    setCards(updatedCards);
  };

  const handleCopy = (index: number): void => {
    navigator.clipboard.writeText(JSON.stringify(cards[index], null, 2));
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
                  {editingIndex !== null ? 'Edit Card' : 'New Card'}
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
                <span className="text-xs text-gray-500">{titleRef.current?.value?.length || 0}/50</span>
              </div>
              <input
                ref={titleRef}
                type="text"
                maxLength={50}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none outline-none transition"
                placeholder="Enter card title"
              />
            </div>

            {/* Description */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">Description</label>
                <span className="text-xs text-gray-500">{descriptionRef.current?.value?.length || 0}/200</span>
              </div>
              <textarea
                ref={descriptionRef}
                rows={4}
                maxLength={200}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none outline-none resize-none transition"
                placeholder="Enter card description"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-3 block">Image</label>

              {/* Upload Area */}
              <div
                className={`mb-4 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                  imageUrl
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
                ) : imageUrl ? (
                  <div className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                        <img
                          src={imageUrl}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-green-600 font-medium">Image uploaded</p>
                        <p className="text-gray-500 text-sm mt-1">Click to change image</p>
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
                    <p className="text-gray-700 font-medium mb-2">Upload an image</p>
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

              {/* URL Input */}
              <input
                ref={imageUrlRef}
                type="url"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none outline-none transition"
                placeholder="Or paste image URL"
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
                {editingIndex !== null ? 'Update Card' : 'Create Card'}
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
            <h1 className="text-3xl font-bold text-gray-900">Card Board</h1>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-black text-white font-semibold px-6 py-3 rounded-xl transition flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Add New Card
            </button>
          </div>
          <p className="text-gray-600 mt-2">Create and manage your visual cards</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-3xl mb-6">
                <ImageIcon className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No Cards Yet</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-8">
                Start by creating your first card. Add images and descriptions to organize your content.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-black text-white font-medium px-6 py-3 rounded-xl transition"
              >
                Create First Card
              </button>
            </div>
          ) : (
            cards.map((card, index) => (
              <div
                key={card.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="w-full h-48 object-cover"
                  />
                  <button
                    onClick={() => toggleFavorite(index)}
                    className="absolute top-3 right-3 bg-white/90 p-2 rounded-full shadow-md hover:shadow-lg transition"
                  >
                    <Star className={`w-4 h-4 ${card.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400 hover:text-yellow-500'}`} />
                  </button>
                  {card.tags && card.tags.length > 0 && (
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                      {card.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="bg-black/70 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-900 text-lg pr-2">{card.title}</h3>
                    <div className="flex items-center gap-1 text-gray-500 text-xs whitespace-nowrap">
                      <Calendar className="w-3 h-3" />
                      {card.date}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{card.description}</p>

                  <div className="flex justify-end items-center pt-4 border-t border-gray-100">
                    <div className="flex gap-2">
                      <button
                        onClick={() => window.open(card.imageUrl, '_blank')}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="View Full Image"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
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

        {cards.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-gray-600">Showing {cards.length} cards</p>
          </div>
        )}
      </div>

      <Modal />
    </div>
  );
}
