"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Phone, Mail, MapPin, Globe, Facebook, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";
import PageHeader from "@/app/components/PageHeader";
import Image from "next/image";

interface AboutData {
  title: string;
  content: string;
  featuredImage?: string;
}

interface ContactInfo {
  address: string;
  mobile: string;
  email: string;
  socialLinks: Array<{
    platform: string;
    url: string;
    logo?: string;
  }>;
}

export default function AboutPreviewPage() {
  const router = useRouter();
  const [aboutData, setAboutData] = useState<AboutData>({
    title: "",
    content: "",
    featuredImage: "",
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
    // Try to get data from localStorage or use mock data
    const loadPreviewData = async () => {
      try {
        setLoading(true);
        
        // In a real app, you would fetch from an API or localStorage
        const mockAboutData: AboutData = {
          title: "About Radio 2PIR",
          content: `<h2>Welcome to Radio 2PIR</h2>
                    <p>Radio 2PIR is a leading radio broadcasting company dedicated to delivering high-quality entertainment and informative content to our listeners across the globe. With over 20 years of experience in the industry, we have become a trusted name in radio broadcasting.</p>
                    
                    <h3>Our Mission</h3>
                    <p>To create meaningful connections through compelling audio content that entertains, informs, and inspires our audience. We believe in the power of radio to bring people together and foster community engagement.</p>
                    
                    <h3>Our Vision</h3>
                    <p>To be the most innovative and influential radio network, setting new standards in broadcasting excellence and audience engagement. We strive to constantly evolve with changing technologies while maintaining our commitment to quality content.</p>
                    
                    <h3>Our Values</h3>
                    <ul>
                      <li><strong>Integrity:</strong> We maintain the highest standards of honesty and ethical practices</li>
                      <li><strong>Innovation:</strong> We embrace creativity and new technologies</li>
                      <li><strong>Community:</strong> We serve and engage with our local communities</li>
                      <li><strong>Excellence:</strong> We strive for the highest quality in everything we do</li>
                      <li><strong>Diversity:</strong> We celebrate and represent diverse voices and perspectives</li>
                    </ul>`,
          featuredImage: "/images/about-hero.jpg",
        };

        const mockContactInfo: ContactInfo = {
          address: "<p><strong>Radio 2PIR Headquarters</strong><br/>123 Broadcast Avenue<br/>Media City, MC 10001<br/>United States</p>",
          mobile: "+1 (555) 123-4567",
          email: "contact@radio2pir.com",
          socialLinks: [
            {
              platform: "Facebook",
              url: "https://facebook.com/radio2pir",
              logo: "/images/facebook-logo.png"
            },
            {
              platform: "Twitter",
              url: "https://twitter.com/radio2pir",
              logo: "/images/twitter-logo.png"
            },
            {
              platform: "Instagram",
              url: "https://instagram.com/radio2pir",
              logo: "/images/instagram-logo.png"
            },
            {
              platform: "YouTube",
              url: "https://youtube.com/radio2pir",
              logo: "/images/youtube-logo.png"
            },
          ]
        };

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));

        setAboutData(mockAboutData);
        setContactInfo(mockContactInfo);

      } catch (error) {
        console.error("Error loading preview data:", error);
      } finally {
        setLoading(false);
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
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-200">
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
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <main className="max-w-6xl mx-auto p-6">
        {/* Hero Section with Featured Image */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-xl">
          <div className="relative h-64 md:h-96 bg-gradient-to-r from-blue-600 to-indigo-600">
            {aboutData.featuredImage ? (
              <div className="w-full h-full relative">
                {/* In a real app, use next/image */}
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${aboutData.featuredImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-10 h-10" />
                  </div>
                  <h1 className="text-4xl font-bold mb-2">Featured Image</h1>
                  <p className="text-white/80">Add a featured image in the editor</p>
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
              <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                Contact Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                      <a 
                        href={`tel:${contactInfo.mobile}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {contactInfo.mobile}
                      </a>
                      <p className="text-sm text-slate-500 mt-1">Available 24/7 for inquiries</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">Email</h3>
                      <a 
                        href={`mailto:${contactInfo.email}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {contactInfo.email}
                      </a>
                      <p className="text-sm text-slate-500 mt-1">Response within 24 hours</p>
                    </div>
                  </div>
                </div>

                {/* Contact Form Placeholder */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Get In Touch</h3>
                  <p className="text-slate-600 mb-6">Have questions? Reach out to us directly through this form.</p>
                  
                  <div className="space-y-4">
                    <div className="h-10 bg-white/80 rounded-lg border border-blue-200 animate-pulse"></div>
                    <div className="h-10 bg-white/80 rounded-lg border border-blue-200 animate-pulse"></div>
                    <div className="h-24 bg-white/80 rounded-lg border border-blue-200 animate-pulse"></div>
                    <div className="h-10 bg-blue-600/20 rounded-lg border border-blue-300 animate-pulse"></div>
                  </div>
                  
                  <p className="text-sm text-slate-500 mt-4 text-center">
                    * Contact form functionality would be implemented on the live website
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Social Media Links */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-purple-600" />
                </div>
                Follow Us
              </h2>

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
                        <p className="text-sm text-slate-500 truncate">{link.url}</p>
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

            {/* Business Hours */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Business Hours</h2>
              <div className="space-y-3">
                {[
                  { day: "Monday - Friday", hours: "8:00 AM - 10:00 PM", current: true },
                  { day: "Saturday", hours: "9:00 AM - 8:00 PM", current: false },
                  { day: "Sunday", hours: "10:00 AM - 6:00 PM", current: false },
                  { day: "Holidays", hours: "By Appointment", current: false },
                ].map((schedule, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      schedule.current ? 'bg-blue-50 border border-blue-200' : 'bg-slate-50'
                    }`}
                  >
                    <span className={`font-medium ${schedule.current ? 'text-blue-700' : 'text-slate-700'}`}>
                      {schedule.day}
                    </span>
                    <span className={`font-semibold ${schedule.current ? 'text-blue-600' : 'text-slate-600'}`}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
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