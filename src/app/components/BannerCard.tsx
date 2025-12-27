"use client";

import { Edit2, Trash2, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { Banner } from "../types/banner";

interface BannerCardProps {
  banner: Banner;
  onEdit: (banner: Banner) => void;
  onDelete: (banner: Banner) => void;
  onToggleStatus: (banner: Banner) => void;
}

export default function BannerCard({ banner, onEdit, onDelete, onToggleStatus }: BannerCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Banner Image */}
      <div className="relative h-40 bg-gray-100 overflow-hidden">
        {banner.imageUrl ? (
          <Image
            src={banner.imageUrl}
            alt={banner.heading}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-50 to-gray-100">
            <p className="text-gray-400 text-sm">No image</p>
          </div>
        )}
        
        {/* Status Badge */}
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${banner.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {banner.isActive ? 'Active' : 'Inactive'}
        </div>
        
        {/* Size Badge */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
          {banner.size === 'desktop' ? 'Desktop' : 'Mobile'}
        </div>
      </div>

      {/* Banner Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg mb-1 truncate">{banner.heading}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{banner.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleStatus(banner)}
              className={`p-2 rounded-lg ${banner.isActive ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
            >
              {banner.isActive ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
            
            <button
              onClick={() => onEdit(banner)}
              className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
            >
              <Edit2 size={16} />
            </button>
            
            <button
              onClick={() => onDelete(banner)}
              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
            >
              <Trash2 size={16} />
            </button>
          </div>
          
          <div className="text-xs text-gray-500">
            {new Date(banner.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
}