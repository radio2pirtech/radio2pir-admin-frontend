"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface BannerLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  banner: {
    heading: string;
    desktop_image_url: string;
    mobile_image_url: string;
  } | null;
}

export default function BannerLightbox({ isOpen, onClose, banner }: BannerLightboxProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen || !banner) return null;

  const slides = [
    {
      type: 'desktop',
      url: banner.desktop_image_url,
      label: 'Desktop Banner',
      alt: `${banner.heading} - Desktop`
    },
    {
      type: 'mobile',
      url: banner.mobile_image_url,
      label: 'Mobile Banner',
      alt: `${banner.heading} - Mobile`
    }
  ].filter(slide => slide.url); // Only show slides that have URLs

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  if (slides.length === 0) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl mx-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-gray-800 bg-opacity-75 text-white rounded-full p-3 hover:bg-opacity-100 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-gray-200 bg-gray-50">
            <h2 className="text-2xl font-bold text-gray-900 text-center">{banner.heading}</h2>
          </div>

          <div className="relative">
            {/* Main Image */}
            <div className="relative h-[500px] bg-gray-100">
              <Image
                src={slides[currentSlide].url}
                alt={slides[currentSlide].alt}
                fill
                className="object-contain"
                unoptimized={slides[currentSlide].url.startsWith('http://localhost')}
              />
            </div>

            {/* Navigation Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 shadow-lg hover:bg-opacity-100 transition-all"
                >
                  <ChevronLeft size={24} className="text-gray-700" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 shadow-lg hover:bg-opacity-100 transition-all"
                >
                  <ChevronRight size={24} className="text-gray-700" />
                </button>
              </>
            )}

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
                  }`}
                />
              ))}
            </div>

            {/* Current Slide Label */}
            <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg">
              <span className="text-sm font-medium">{slides[currentSlide].label}</span>
            </div>
          </div>

          {/* Slide Counter */}
          <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
            <span className="text-sm text-gray-600">
              {currentSlide + 1} of {slides.length} banners
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
