"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Phone, Mail, MapPin, Globe, Facebook, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";
import PageHeader from "@/app/components/PageHeader";
import Image from "next/image";
import { aboutService } from "@/app/services/api/aboutService";
import { SocialLink } from "@/app/types/about";

interface AboutData {
  title: string;
  content: string;
  aboutImage?: string;
  logo?: string;
}

interface ContactInfo {
  address: string;
  mobile: string;
  email: string;
  officeTime?: string;
  experience?: string;
  satisfaction?: string;
  rating?: string;
  response?: string;
  socialLinks: SocialLink[];
}

export default function AboutPreviewPage() {
  const router = useRouter();

  const [aboutData, setAboutData] = useState<AboutData>({
    title: "",
    content: "",
    aboutImage: "",
    logo: "",
  });
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: "",
    mobile: "",
    email: "",
    socialLinks: [],
  });
  const [loading, setLoading] = useState(true);

  // Get platform icon component
  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    switch (platformLower) {
      case 'facebook':
        return <Facebook className="w-5 h-5" />;
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      case 'youtube':
        return <Youtube className="w-5 h-5" />;
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  // Get platform color
  const getPlatformColor = (platform: string) => {
    const platformLower = platform.toLowerCase();
    switch (platformLower) {
      case 'facebook':
        return 'bg-blue-500 text-white';
      case 'twitter':
        return 'bg-sky-500 text-white';
      case 'instagram':
        return 'bg-gradient-to-r from-purple-500 to-pink-500 text-white';
      case 'youtube':
        return 'bg-red-600 text-white';
      case 'linkedin':
        return 'bg-blue-600 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  useEffect(() => {
    const loadPreviewData = async () => {
      try {
        console.log("Starting to load preview data...");
        setLoading(true);

        const apiData = await aboutService.index();
        console.log("API response received:", apiData);

        if (apiData) {
          console.log("Processing API data...");

          // Map API data to component state
          const mappedAboutData: AboutData = {
            title: apiData.title || "",
            content: apiData.content || "",
            aboutImage: apiData.about_image || "",
            logo: apiData.logo || "",
          };

          console.log("Mapped about data:", mappedAboutData);

          // Parse email and mobile as strings from API
          const mappedContactInfo: ContactInfo = {
            address: apiData.address || "",
            mobile: apiData.mobile ? String(apiData.mobile) : "",
            email: apiData.email ? String(apiData.email) : "",
            officeTime: apiData.office_time || "",
            experience: apiData.experience || "",
            satisfaction: apiData.satisfaction || "",
            rating: apiData.rating || "",
            response: apiData.response || "",
            socialLinks: apiData.social_links || [],
          };

          console.log("Mapped contact info:", mappedContactInfo);

          setAboutData(mappedAboutData);
          setContactInfo(mappedContactInfo);

          console.log("State updated successfully");
        } else {
          console.warn("No data received from API");
        }

      } catch (error) {
        console.error("Error loading preview data:", error);
      } finally {
        setLoading(false);
        console.log("Loading completed");
      }
    };

    loadPreviewData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading preview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Preview Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/admin/about")}
              className="flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 rounded-xl transition-all duration-200"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Editor</span>
            </button>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-slate-500">
                <p>Preview Mode • {new Date().toLocaleDateString()}</p>
              </div>
              <button
                onClick={() => router.push("/admin/about/edit")}
                className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <main className="max-w-6xl mx-auto p-6">
        {/* Hero Section with about Image */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-xl">
          <div className="relative h-64 md:h-96 bg-gradient-to-r from-blue-600 to-indigo-600">
            {aboutData.aboutImage ? (
              <div className="w-full h-full relative">
                {/* In a real app, use next/image */}
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${aboutData.aboutImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-10 h-10" />
                  </div>
                  <h1 className="text-4xl font-bold mb-2">about Image</h1>
                  <p className="text-white/80">Add a about image in the editor</p>
                </div>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{aboutData.title}</h1>
              <p className="text-xl text-white/90 max-w-3xl">Discover our story, mission, and values</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: aboutData.content }}
              />
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Contact Information</h2>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Address</h3>
                    <div
                      className="text-slate-600"
                      dangerouslySetInnerHTML={{ __html: contactInfo.address }}
                    />
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Phone</h3>
                    {contactInfo.mobile ? (
                      <a
                        href={`tel:${contactInfo.mobile}`}
                        className="block text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {contactInfo.mobile}
                      </a>
                    ) : (
                      <p className="text-slate-500">No phone number available</p>
                    )}
                    <p className="text-sm text-slate-500 mt-1">Available 24/7 for inquiries</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Email</h3>
                    {contactInfo.email ? (
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="block text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {contactInfo.email}
                      </a>
                    ) : (
                      <p className="text-slate-500">No email available</p>
                    )}
                    <p className="text-sm text-slate-500 mt-1">Response within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Social Media Links */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Follow Us</h2>
              </div>

              {contactInfo.socialLinks.length > 0 ? (
                <div className="space-y-4">
                  {contactInfo.socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 group"
                    >
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getPlatformColor(link.platform)}`}>
                        {getPlatformIcon(link.platform)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 group-hover:text-blue-700">
                          {link.platform}
                        </p>
                        <p className="text-sm text-slate-500 break-words">{link.url}</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-slate-600 font-medium">No social links added</p>
                  <p className="text-sm text-slate-500 mt-1">Add social media links in the editor</p>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-500 text-center">
                  Stay updated with our latest news and announcements
                </p>
              </div>
            </div>

            {/* Business Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Business Information</h2>
              <div className="space-y-4">
                {contactInfo.officeTime && (
                  <div className="flex items-start gap-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-700">Office Hours</p>
                      <p className="text-blue-600 font-semibold">{contactInfo.officeTime}</p>
                    </div>
                  </div>
                )}

                {contactInfo.experience && (
                  <div className="flex items-start gap-4 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-700">Experience</p>
                      <p className="text-slate-600 font-semibold">{contactInfo.experience}</p>
                    </div>
                  </div>
                )}

                {contactInfo.satisfaction && (
                  <div className="flex items-start gap-4 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-700">Satisfaction</p>
                      <p className="text-slate-600 font-semibold">{contactInfo.satisfaction}</p>
                    </div>
                  </div>
                )}

                {contactInfo.rating && (
                  <div className="flex items-start gap-4 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-700">Rating</p>
                      <p className="text-slate-600 font-semibold">{contactInfo.rating}</p>
                    </div>
                  </div>
                )}

                {contactInfo.response && (
                  <div className="flex items-start gap-4 p-3 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-700">Response Time</p>
                      <p className="text-slate-600 font-semibold">{contactInfo.response}</p>
                    </div>
                  </div>
                )}

                {(!contactInfo.officeTime && !contactInfo.experience && !contactInfo.satisfaction && !contactInfo.rating && !contactInfo.response) && (
                  <div className="text-center py-6 text-slate-400 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50/50">
                    <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <p className="text-slate-600 font-medium">No business information added</p>
                    <p className="text-sm text-slate-500 mt-1">Add details in the editor</p>
                  </div>
                )}
              </div>
              <p className="text-sm text-slate-500 mt-6 text-center italic">
                * Emergency broadcasting available 24/7
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm text-slate-600">This is a preview. Changes made here are not saved.</span>
          </div>
        </div>
      </main>
    </div>
  );
}
