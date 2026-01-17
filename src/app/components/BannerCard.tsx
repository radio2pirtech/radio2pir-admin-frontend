"use client";

import { useState } from "react";
import { Trash2, Eye, EyeOff, Edit2, Maximize2 } from "lucide-react";
import Image from "next/image";
import { Banner } from "../types/banner";
import BannerLightbox from "./BannerLightbox";

interface ApiBannerData {
  heading: string;
  desktop_image_url: string;
  mobile_image_url: string;
}

interface BannerCardProps {
  banner: Banner;
  bannerData: ApiBannerData;
  onEdit: (banner: Banner) => void;
  onDelete: (banner: Banner) => void;
  onToggleStatus: (banner: Banner) => void;
}

export default function BannerCard({
  banner,
  bannerData,
  onEdit,
  onDelete,
  onToggleStatus,
}: BannerCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Banner Image */}
      <div className="relative h-40 bg-gray-100 overflow-hidden group">
        {banner.imageUrl ? (
          <Image
            src={banner.imageUrl}
            alt={`${banner.heading} banner`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized={banner.imageUrl.startsWith('http://localhost')}
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 bg-gray-200 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm font-medium">No image</p>
            </div>
          </div>
        )}


      </div>

      {/* Banner Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg mb-1 break-words">
          {banner.heading}
        </h3>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {banner.description}
        </p>

        <div className="flex items-center justify-between">
          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLightboxOpen(true)}
              className={`p-2 rounded-lg ${
                banner.isActive
                  ? "bg-green-50 text-green-600 hover:bg-green-100"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
              title="Toggle Status"
            >
              {banner.isActive ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>

            <button
              onClick={() => onEdit(banner)}
              className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
              title="Edit Banner"
            >
              <Edit2 size={16} />
            </button>

            <button
              onClick={() => onDelete(banner)}
              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
              title="Delete Banner"
            >
              <Trash2 size={16} />
            </button>
          </div>

          {/* Created Date */}
          <div className="text-xs text-gray-500">
            {new Date(banner.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <BannerLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        banner={bannerData}
      />
    </div>
  );
}
