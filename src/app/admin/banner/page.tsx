"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, MonitorSmartphone, Monitor, Smartphone } from "lucide-react";
import BannerCard from "@/app/components/BannerCard";
import { Banner, BannerSize } from "@/app/types/banner";

// Mock data - Replace with actual API calls
const mockBanners: Banner[] = [
  {
    id: "1",
    heading: "Grand Winter Sale!",
    description: "Get up to 50% off on winter collections",
    ctaText: "Shop Now",
    ctaLink: "https://example.com/winter-sale",
    imageUrl: "/banners/winter-sale.jpg",
    size: "desktop",
    isActive: true,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    heading: "Summer Gadget Deals",
    description: "Cool gadgets for hot summer days",
    ctaText: "Explore Deals",
    ctaLink: "https://example.com/summer-deals",
    imageUrl: "/banners/summer-deals.jpg",
    size: "mobile",
    isActive: true,
    createdAt: new Date("2024-02-20"),
    updatedAt: new Date("2024-02-20"),
  },
  {
    id: "3",
    heading: "Back to School Savings",
    description: "Everything you need for the new school year",
    ctaText: "Learn More",
    ctaLink: "https://example.com/school-savings",
    imageUrl: "/banners/school-savings.jpg",
    size: "desktop",
    isActive: false,
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-10"),
  },
];

export default function BannersPage() {
  const router = useRouter();
  const [banners, setBanners] = useState<Banner[]>(mockBanners);
  const [selectedSize, setSelectedSize] = useState<BannerSize | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter banners based on selected size and search term
  const filteredBanners = banners.filter((banner) => {
    const matchesSize = selectedSize === "all" || banner.size === selectedSize;
    const matchesSearch = banner.heading.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         banner.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSize && matchesSearch;
  });

  const handleEdit = (banner: Banner) => {
    router.push(`/admin/banner/edit/${banner.id}`);
  };

  const handleDelete = (banner: Banner) => {
    if (window.confirm(`Are you sure you want to delete "${banner.heading}"?`)) {
      setBanners(banners.filter((b) => b.id !== banner.id));
      // TODO: Implement API call to delete banner
    }
  };

  const handleToggleStatus = (banner: Banner) => {
    const updatedBanners = banners.map((b) =>
      b.id === banner.id ? { ...b, isActive: !b.isActive } : b
    );
    setBanners(updatedBanners);
    // TODO: Implement API call to update banner status
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Banner Management</h1>
              <p className="text-gray-600 mt-1">Manage your website banners and promotions</p>
            </div>
            <button
              onClick={() => router.push("/admin/banner/create")}
              className="flex items-center gap-2 bg-black text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Plus size={20} />
              Add New Banner
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6">
          <div className="flex items-center gap-2 bg-white rounded-xl p-1 border border-gray-200 w-fit">
            <button
              onClick={() => setSelectedSize("all")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${selectedSize === "all" ? "bg-black text-white" : "text-gray-600 hover:bg-gray-50"}`}
            >
              <MonitorSmartphone size={18} />
              All Banners
            </button>
            <button
              onClick={() => setSelectedSize("desktop")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${selectedSize === "desktop" ? "bg-black text-white" : "text-gray-600 hover:bg-gray-50"}`}
            >
              <Monitor size={18} />
              Desktop
            </button>
            <button
              onClick={() => setSelectedSize("mobile")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${selectedSize === "mobile" ? "bg-black text-white" : "text-gray-600 hover:bg-gray-50"}`}
            >
              <Smartphone size={18} />
              Mobile
            </button>
          </div>
        </div>

        {/* Search and Stats */}
        <div className="mb-6 flex items-center justify-between">
          <div className="relative w-96">
            <input
              type="text"
              placeholder="Search banners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-10 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            Showing {filteredBanners.length} of {banners.length} banners
          </div>
        </div>

        {/* Banners Grid */}
        {filteredBanners.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBanners.map((banner) => (
              <BannerCard
                key={banner.id}
                banner={banner}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <MonitorSmartphone className="text-gray-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No banners found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm ? "Try a different search term" : "Get started by creating your first banner"}
            </p>
            <button
              onClick={() => router.push("/admin/banner/new")}
              className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Create First Banner
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
          © 2025 Radio 2PIR Admin Dashboard. All rights reserved.
        </div>
      </div>
    </div>
  );
}