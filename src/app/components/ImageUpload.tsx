"use client";

import { useState } from "react";
import { Upload, Trash2 } from "lucide-react";

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  name: string;
  size: number;
}

interface ImageUploadProps {
  label: string;
  description?: string;
  multiple?: boolean;
  accept?: string;
  maxFiles?: number;
  onImagesChange: (images: UploadedImage[]) => void;
  initialImages?: UploadedImage[];
  className?: string;
  id?: string;
}

export default function ImageUpload({
  label,
  description,
  multiple = true,
  accept = "image/*",
  maxFiles,
  onImagesChange,
  initialImages = [],
  className = "",
  id
}: ImageUploadProps) {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(initialImages);
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = (files: FileList) => {
    const newImages: UploadedImage[] = [];
    const currentCount = uploadedImages.length;

    Array.from(files).forEach((file, index) => {
      if (maxFiles && currentCount + newImages.length >= maxFiles) return;

      const image: UploadedImage = {
        id: `img-${Date.now()}-${index}`,
        file,
        preview: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
      };
      newImages.push(image);
    });

    const updatedImages = [...uploadedImages, ...newImages];
    setUploadedImages(updatedImages);
    onImagesChange(updatedImages);
  };

  const removeImage = (id: string) => {
    const updatedImages = uploadedImages.filter(img => img.id !== id);
    setUploadedImages(updatedImages);
    onImagesChange(updatedImages);
  };

  const clearAll = () => {
    setUploadedImages([]);
    onImagesChange([]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);

    if (e.dataTransfer.files) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-medium text-slate-700">{label}</h4>
          {description && (
            <p className="text-xs text-slate-500 mt-1">{description}</p>
          )}
        </div>
        {uploadedImages.length > 0 && (
          <button
            onClick={clearAll}
            className="text-xs text-red-500 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragOver
            ? 'border-blue-400 bg-blue-50'
            : 'border-slate-300 hover:border-blue-400'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          multiple={multiple}
          accept={accept}
          onChange={(e) => {
            if (e.target.files) {
              handleFileSelect(e.target.files);
            }
          }}
          className="hidden"
          id={id || `file-upload-${label.replace(/\s+/g, '-').toLowerCase()}`}
        />
        <label
          htmlFor={id || `file-upload-${label.replace(/\s+/g, '-').toLowerCase()}`}
          className="cursor-pointer block"
        >
          <Upload size={32} className="mx-auto mb-4 text-slate-400" />
          <p className="text-lg font-medium text-slate-700 mb-2">
            Click to upload images
          </p>
          <p className="text-sm text-slate-500">
            or drag and drop here
            {maxFiles && ` (max ${maxFiles} files)`}
          </p>
        </label>
      </div>

      {/* Uploaded Images List */}
      {uploadedImages.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h5 className="text-sm font-medium text-slate-700">
              Uploaded Images ({uploadedImages.length})
            </h5>
          </div>

          <div className="grid gap-3">
            {uploadedImages.map((image) => (
              <div
                key={image.id}
                className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={image.preview}
                    alt={image.name}
                    className="w-16 h-12 object-cover rounded border"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 break-words w-full">
                    {image.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {(image.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>

                <button
                  onClick={() => removeImage(image.id)}
                  className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                  title="Remove image"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
