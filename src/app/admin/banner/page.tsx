"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Plus, MonitorSmartphone } from "lucide-react";
import BannerCard from "@/app/components/BannerCard";
import { Banner, BannerSize } from "@/app/types/banner";
import { useGetBanner } from "@/app/Hooks/getBanner";
import { bannerService } from "@/app/services/api/bannerService";
import { showToast } from "@/app/lib/toast";

export default function BannersPage() {
  const { bannersList, isLoading, isError } = useGetBanner();

  const router = useRouter();
  // Use fetched banners if available, otherwise use mock data for development
  const [banners, setBanners] = useState<Banner[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

// Update local state when fetched banners change
const mappedBanners: Banner[] = useMemo(() => {
  if (!bannersList) return [];

  return bannersList.map((banner): Banner => ({
    id: banner.id,
    heading: banner.heading,
    description: banner.description,
    button_text: banner.button_text ?? "",
    button_link: banner.button_link ?? "",
    imageUrl: banner.desktop_image_url || banner.mobile_image_url,
    size: (banner.desktop_image_url ? "desktop" : "mobile") as BannerSize,
    isActive: true,
    createdAt: new Date(banner.created_at),
  }));
}, [bannersList]);

useEffect(() => {
  setBanners(mappedBanners);
}, [mappedBanners]);



  // Filter banners based on search term
  const filteredBanners = banners.filter((banner) => {
    const matchesSearch = banner.heading.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         banner.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });


  const handleEdit = (banner: Banner) => {
    router.push(`/admin/banner/edit/${banner.id}`);
  };

  const handleDelete = async (banner: Banner) => {
      try {
        await bannerService.delete(banner.id.toString());
        setBanners(banners.filter((b) => b.id !== banner.id));
        showToast.success('Banner deleted successfully');
      } catch (error) {
        console.error('Failed to delete banner:', error);
        showToast.error('Failed to delete banner. Please try again.');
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



        {/* Search and Stats */}
        <div className="mb-6 flex items-center justify-between">
          <div className="relative w-96">
            <input
              type="text"
              placeholder="Search banners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-10 bg-white border border-gray-300 rounded-lg focus:outline-none  focus:ring-black focus:border-transparent"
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
            {filteredBanners.map((banner) => {
              // Find the original banner data with both URLs
              const originalBanner = bannersList?.find(b => b.id === banner.id);
              return (
                <BannerCard
                  key={banner.id}
                  banner={banner}
                  bannerData={{
                    heading: originalBanner?.heading || banner.heading,
                    desktop_image_url: originalBanner?.desktop_image_url || '',
                    mobile_image_url: originalBanner?.mobile_image_url || '',
                  }}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggleStatus={handleToggleStatus}
                />
              );
            })}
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
