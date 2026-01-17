"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Save, RefreshCw, Eye, Upload, Trash2, Plus, Globe, Link2, Image as ImageIcon } from "lucide-react";
import PageHeader from "@/app/components/PageHeader";
import FormField from "@/app/components/FormField";
import QuillEditor from "@/app/components/QuillEditor";
import { aboutService } from "@/app/services/api/aboutService";
import { ApiAbout, SocialLink, AboutData } from "@/app/types/about";

// Custom interfaces for the edit page
interface EditAboutData {
  id?: string;
  title: string;
  content: string;
  aboutImage?: string;
  logo?: string;
}

interface EditContactInfo {
  address: string;
  mobile: string;
  email: string;
  officeTime: string;
  experience: string;
  satisfaction: string;
  rating: string;
  response: string;
  socialLinks: SocialLink[];
}

export default function AboutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<EditAboutData>({
    title: "",
    content: "",
    aboutImage: "",
    logo: "",
  });
  const [contactInfo, setContactInfo] = useState<EditContactInfo>({
    address: "",
    mobile: "",
    email: "",
    officeTime: "",
    experience: "",
    satisfaction: "",
    rating: "",
    response: "",
    socialLinks: [],
  });

  // Helper function to safely convert to string
  const safeString = (value: any): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedLogo, setSelectedLogo] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState("");

  // Load existing data on component mount
  useEffect(() => {
    loadAboutData();
  }, []);

  const loadAboutData = async () => {
    try {
      setLoading(true);
      const response: ApiAbout = await aboutService.index();

      setFormData({
        id: response.id?.toString(),
        title: response.title,
        content: response.content,
        aboutImage: response.about_image,
        logo: response.logo,
      });

      // Parse email and mobile as strings from API
      setContactInfo({
        address: safeString(response.address),
        mobile: safeString(response.mobile),
        email: safeString(response.email),
        officeTime: safeString(response.office_time),
        experience: safeString(response.experience),
        satisfaction: safeString(response.satisfaction),
        rating: safeString(response.rating),
        response: safeString(response.response),
        socialLinks: response.social_links || [],
      });

    } catch (error) {
      console.error("Error loading about data:", error);
      setErrors({ general: "Failed to load about data" });
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.content.trim()) {
      newErrors.content = "Content is required";
    }

    // if (formData.content.trim().length < 50) {
    //   newErrors.content = "Content must be at least 50 characters";
    // }

    // Validate contact information
    const addressStr = safeString(contactInfo.address);
    if (!addressStr.trim()) {
      newErrors.address = "Address is required";
    }

    const mobileStr = safeString(contactInfo.mobile);
    if (!mobileStr.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\+?[0-9]{10,15}$/.test(mobileStr)) {
      newErrors.mobile = "Please enter a valid mobile number";
    }

    const emailStr = safeString(contactInfo.email);
    if (!emailStr.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Validate social links
    contactInfo.socialLinks.forEach((link, index) => {
      if (!link.url.trim()) {
        newErrors[`social_${index}_url`] = "URL is required";
      } else if (!/^https?:\/\/.+\..+$/.test(link.url)) {
        newErrors[`social_${index}_url`] = "Please enter a valid URL";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof AboutData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData(prev => ({
        ...prev,
        [field]: e.target.value
      }));
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: "" }));
      }
    };

  const handleContactInputChange = (field: 'mobile' | 'email' | 'officeTime' | 'experience' | 'satisfaction' | 'rating' | 'response') =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setContactInfo(prev => ({
        ...prev,
        [field]: value
      }));
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: "" }));
      }
    };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors({ image: "Please select a valid image file" });
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ image: "Image size must be less than 5MB" });
        return;
      }
      setSelectedImage(file);
      setErrors(prev => ({ ...prev, image: "" }));
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors({ logo: "Please select a valid image file" });
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setErrors({ logo: "Logo size must be less than 2MB" });
        return;
      }
      setSelectedLogo(file);
      setErrors(prev => ({ ...prev, logo: "" }));
    }
  };

  const handleSocialUrlChange = (index: number) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const updatedLinks = [...contactInfo.socialLinks];
      const url = e.target.value;

      // Extract platform name from URL
      let platform = "";
      try {
        const urlObj = new URL(url);
        const domain = urlObj.hostname.replace('www.', '');
        platform = domain.split('.')[0];
        platform = platform.charAt(0).toUpperCase() + platform.slice(1);
      } catch {
        // If URL is not valid yet, don't set platform
      }

      updatedLinks[index] = {
        ...updatedLinks[index],
        url: url,
        platform: platform || updatedLinks[index].platform
      };
      setContactInfo(prev => ({ ...prev, socialLinks: updatedLinks }));

      if (errors[`social_${index}_url`]) {
        setErrors(prev => ({ ...prev, [`social_${index}_url`]: "" }));
      }
    };

  const handleSocialLogoChange = (index: number) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        if (!file.type.startsWith('image/')) {
          setErrors({ [`social_${index}_logo`]: "Please select a valid image file" });
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          setErrors({ [`social_${index}_logo`]: "Logo size must be less than 2MB" });
          return;
        }

        const updatedLinks = [...contactInfo.socialLinks];
        updatedLinks[index] = {
          ...updatedLinks[index],
          logo: file
        };
        setContactInfo(prev => ({ ...prev, socialLinks: updatedLinks }));

        setErrors(prev => ({ ...prev, [`social_${index}_logo`]: "" }));
      }
    };

  const addSocialLink = () => {
    setContactInfo(prev => ({
      ...prev,
      socialLinks: [...prev.socialLinks, { url: "", platform: "" }]
    }));
  };

  const removeSocialLink = (index: number) => {
    const updatedLinks = contactInfo.socialLinks.filter((_, i) => i !== index);
    setContactInfo(prev => ({ ...prev, socialLinks: updatedLinks }));
  };

  const removeSocialLogo = (index: number) => {
    const updatedLinks = [...contactInfo.socialLinks];
    updatedLinks[index] = { ...updatedLinks[index], logo: undefined };
    setContactInfo(prev => ({ ...prev, socialLinks: updatedLinks }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSaving(true);
    setSuccessMessage("");

    try {
      const submitData = new FormData();

      // Add form data
      submitData.append("title", formData.title);
      submitData.append("content", formData.content);

      // Add contact information
      submitData.append("address", safeString(contactInfo.address));
      submitData.append("mobile", safeString(contactInfo.mobile));
      submitData.append("email", safeString(contactInfo.email));
      submitData.append("office_time", safeString(contactInfo.officeTime));
      submitData.append("experience", safeString(contactInfo.experience));
      submitData.append("satisfaction", safeString(contactInfo.satisfaction));
      submitData.append("rating", safeString(contactInfo.rating));
      submitData.append("response", safeString(contactInfo.response));

      // Add social links in array format
      contactInfo.socialLinks.forEach((link, index) => {
        submitData.append(`social_links[${index}][url]`, link.url);
        submitData.append(`social_links[${index}][platform]`, link.platform || '');
        if (link.logo instanceof File) {
          submitData.append(`social_links[${index}][logo]`, link.logo);
        }
      });

      // Add image if selected
      if (selectedImage) {
        submitData.append("about_image", selectedImage);
      }

      // Add logo if selected
      if (selectedLogo) {
        submitData.append("logo", selectedLogo);
      }

      await aboutService.update(submitData);

      setSuccessMessage("About page and contact information updated successfully!");
      router.push("/admin/about");
      setTimeout(() => setSuccessMessage(""), 3000);

    } catch (error) {
      console.error("Error saving about data:", error);
      setErrors({ general: "Failed to save about data. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  const handlePreview = () => {
    router.push("/admin/about");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading about page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <PageHeader
        title="About Page"
        className=""
        backButtonAction={() => router.push("/admin/about")}
      >
      </PageHeader>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        {/* Success Message */}
        {successMessage && (
          <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-green-800 font-semibold">{successMessage}</p>
                <p className="text-green-600 text-sm">Changes have been saved successfully.</p>
              </div>
            </div>
          </div>
        )}

        {/* General Error */}

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200/80 p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">About Page Editor</h1>
                <p className="text-slate-600 mt-2 text-base">Manage your company's about page content and contact information</p>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="px-4 py-2 bg-white/60 text-slate-700 rounded-full border border-slate-200 font-medium">
                  Last updated: {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Contact Information Section */}
            <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-3xl border border-slate-200/80 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89-5.26a2 2 0 012.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Contact Information</h2>
                  <p className="text-slate-600 text-sm">Update your company's contact details</p>
                </div>
              </div>

              <div className="space-y-6">
                <FormField
                  label="Company Address"
                  error={errors.address}
                  required
                >
                  <QuillEditor
                    value={contactInfo.address}
                    onChange={(value) => {
                      setContactInfo(prev => ({ ...prev, address: value }));
                      if (errors.address) {
                        setErrors(prev => ({ ...prev, address: "" }));
                      }
                    }}
                    placeholder="Enter your company address with formatting..."
                    height="150px"
                  />
                </FormField>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    label="Mobile Number"
                    htmlFor="mobile"
                    error={errors.mobile}
                    required
                  >
                    <input
                      id="mobile"
                      type="tel"
                      value={contactInfo.mobile}
                      onChange={handleContactInputChange('mobile')}
                      className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200"
                      placeholder="+91 9876543210"
                    />
                  </FormField>

                  <FormField
                    label="Email Address"
                    htmlFor="email"
                    error={errors.email}
                    required
                  >
                    <input
                      id="email"
                      type="email"
                      value={contactInfo.email}
                      onChange={handleContactInputChange('email')}
                      className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200"
                      placeholder="contact@radio2pir.com"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <FormField
                    label="Office Time"
                    htmlFor="officeTime"
                    error={errors.officeTime}
                  >
                    <input
                      id="officeTime"
                      type="text"
                      value={contactInfo.officeTime}
                      onChange={handleContactInputChange('officeTime')}
                      className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200"
                      placeholder="Mon-Fri 9AM-6PM"
                    />
                  </FormField>

                  <FormField
                    label="Experience"
                    htmlFor="experience"
                    error={errors.experience}
                  >
                    <input
                      id="experience"
                      type="text"
                      value={contactInfo.experience}
                      onChange={handleContactInputChange('experience')}
                      className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200"
                      placeholder="10+ years"
                    />
                  </FormField>

                  <FormField
                    label="Satisfaction"
                    htmlFor="satisfaction"
                    error={errors.satisfaction}
                  >
                    <input
                      id="satisfaction"
                      type="text"
                      value={contactInfo.satisfaction}
                      onChange={handleContactInputChange('satisfaction')}
                      className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200"
                      placeholder="98%"
                    />
                  </FormField>

                  <FormField
                    label="Rating"
                    htmlFor="rating"
                    error={errors.rating}
                  >
                    <input
                      id="rating"
                      type="text"
                      value={contactInfo.rating}
                      onChange={handleContactInputChange('rating')}
                      className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200"
                      placeholder="4.8/5"
                    />
                  </FormField>

                  <FormField
                    label="Response"
                    htmlFor="response"
                    error={errors.response}
                  >
                    <input
                      id="response"
                      type="text"
                      value={contactInfo.response}
                      onChange={handleContactInputChange('response')}
                      className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200"
                      placeholder="< 24 hours"
                    />
                  </FormField>
                </div>



                {/* Logo Upload Section */}
                <div className="border-t border-slate-200/80 pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center shadow-lg">
                      <ImageIcon className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Company Logo</h3>
                      <p className="text-slate-600 text-sm">Upload your company logo for the about page</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/80 rounded-xl border border-slate-200/80 p-4 shadow-sm">
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-slate-700">
                          Logo Image
                        </label>
                        <div className="flex items-center gap-4">
                          <label
                            htmlFor="companyLogo"
                            className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-slate-300/60 rounded-lg bg-slate-50/50 hover:bg-slate-50 hover:border-slate-400/60 transition-all duration-200 cursor-pointer"
                          >
                            <Upload className="w-5 h-5 text-slate-500" />
                            <span className="text-sm text-slate-600 font-medium">Choose File</span>
                          </label>
                          <span className="text-xs text-slate-400">PNG, JPG up to 2MB</span>
                        </div>
                        <input
                          id="companyLogo"
                          type="file"
                          accept="image/*"
                          onChange={handleLogoChange}
                          className="hidden"
                        />

                        {(selectedLogo || formData.logo) && (
                          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                            <img
                              src={selectedLogo ? URL.createObjectURL(selectedLogo) : formData.logo}
                              alt="Company logo preview"
                              className="w-12 h-12 object-contain rounded border border-slate-200 p-1 bg-white"
                              onError={(e) => {
                                e.currentTarget.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23f3f4f6"><rect width="100" height="100"/></svg>';
                              }}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-900 break-words">
                                {selectedLogo ? `New: ${selectedLogo.name}` : "Current company logo"}
                              </p>
                              <p className="text-xs text-slate-500">
                                {selectedLogo
                                  ? `${(selectedLogo.size / 1024 / 1024).toFixed(2)} MB`
                                  : "Existing logo from server"
                                }
                              </p>
                            </div>
                            {selectedLogo && (
                              <button
                                type="button"
                                onClick={() => setSelectedLogo(null)}
                                className="px-2 py-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors duration-200 text-xs font-medium"
                              >
                                Remove New
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media Section */}
                <div className="border-t border-slate-200/80 pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center shadow-lg">
                      <Globe className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Social Media Links</h3>
                      <p className="text-slate-600 text-sm">Add your social media profiles</p>
                    </div>
                    <button
                      type="button"
                      onClick={addSocialLink}
                      className="ml-auto flex items-center gap-2 px-3 py-2 bg-black from-purple-600 to-purple-700 text-white rounded-lg hover:shadow-md transition-all duration-200 hover:scale-[1.02] font-medium text-sm"
                    >
                      <Plus size={16} />
                      Add Link
                    </button>
                  </div>

                  {contactInfo.socialLinks.length === 0 ? (
                    <div className="text-center py-6 text-slate-400 border-2 border-dashed border-slate-300/60 rounded-lg bg-white/50">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Link2 className="w-5 h-5 text-purple-600" />
                      </div>
                      <p className="text-slate-700 text-sm font-medium mb-1">No social media links added yet</p>
                      <p className="text-xs text-slate-500">Click "Add Link" to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {contactInfo.socialLinks.map((link, index) => (
                        <div key={index} className="bg-white/80 rounded-lg border border-slate-200/80 p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-blue-100 rounded-lg flex items-center justify-center shadow-sm">
                                {link.logo ? (
                                  <img
                                    src={link.logo instanceof File ? URL.createObjectURL(link.logo) : link.logo}
                                    alt={`${link.platform} logo`}
                                    className="w-5 h-5 object-contain"
                                  />
                                ) : (
                                  <Link2 className="w-5 h-5 text-slate-500" />
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{link.platform || 'Social Link'}</p>
                                <p className="text-xs text-slate-500 break-words max-w-xs">{link.url || 'No URL provided'}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeSocialLink(index)}
                              className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors duration-200"
                              title="Remove link"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          <div className="space-y-3">
                            {/* URL Field */}
                            <FormField
                              label="Profile URL"
                              htmlFor={`url_${index}`}
                              error={errors[`social_${index}_url`]}
                              required
                            >
                              <input
                                id={`url_${index}`}
                                type="url"
                                value={link.url}
                                onChange={handleSocialUrlChange(index)}
                                className="w-full px-3 py-2 bg-white border border-slate-300/80 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200 text-sm"
                                placeholder="https://platform.com/yourprofile"
                              />
                            </FormField>

                            {/* Logo Upload */}
                              {/* <div>
                                <label className="block text-xs font-medium text-slate-700 mb-2">
                                  Custom Logo (Optional)
                                </label>
                                {link.logo ? (
                                  <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg border border-slate-200">
                                    <img
                                      src={link.logo instanceof File ? URL.createObjectURL(link.logo) : link.logo}
                                      alt={`${link.platform} logo`}
                                      className="w-8 h-8 object-contain rounded border border-slate-200 p-1 bg-white"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-medium text-slate-900 break-words">
                                        {link.logo instanceof File ? link.logo.name : "Custom logo"}
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeSocialLogo(index)}
                                      className="px-2 py-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors duration-200 text-xs font-medium"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                ) : (
                                  <label
                                    htmlFor={`socialLogo_${index}`}
                                    className="flex items-center gap-3 px-3 py-2 border-2 border-dashed border-slate-300/60 rounded-lg bg-slate-50/50 hover:bg-slate-50 hover:border-slate-400/60 transition-all duration-200 cursor-pointer"
                                  >
                                    <Upload className="w-4 h-4 text-slate-500" />
                                    <span className="text-sm text-slate-600 font-medium">Choose Logo</span>
                                  </label>
                                )}
                                <input
                                  id={`socialLogo_${index}`}
                                  type="file"
                                  accept="image/*"
                                  onChange={handleSocialLogoChange(index)}
                                  className="hidden"
                                />
                              </div> */}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main About Content Section */}
            <div className="bg-gradient-to-br from-slate-50 to-indigo-50/30 rounded-3xl border border-slate-200/80 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">About Content</h2>
                  <p className="text-slate-600 text-sm">Edit your company's story and about image</p>
                </div>
              </div>

              <div className="space-y-6">
                <FormField
                  label="Page Title"
                  htmlFor="title"
                  error={errors.title}
                  required
                >
                  <input
                    id="title"
                    type="text"
                    value={formData.title}
                    onChange={handleInputChange('title')}
                    className="w-full px-4 py-3 bg-white/80 border border-slate-300/80 rounded-xl focus:border-blue-500  focus:ring-blue-100 placeholder:text-slate-400 transition-all duration-200 text-lg font-semibold"
                    placeholder="Enter the main title for your about page"
                  />
                </FormField>

                <div className="">
                  <FormField
                    label="Content"
                    error={errors.content}
                    required
                  >
                    <QuillEditor
                      value={formData.content}
                      onChange={(value) => {
                        setFormData(prev => ({ ...prev, content: value }));
                        if (errors.content) {
                          setErrors(prev => ({ ...prev, content: "" }));
                        }
                      }}
                      placeholder="Tell your story, mission, vision, and what makes your company special..."
                      height="350px"
                    />
                  </FormField>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <FormField
                    label="about Image"
                    htmlFor="aboutImage"
                    error={errors.image}
                  >
                    <div className="space-y-4">
                      {/* Upload Area */}
                      <label
                        htmlFor="aboutImage"
                        className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 hover:border-gray-400 transition-colors duration-200"
                      >
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                          <Upload className="w-6 h-6 text-blue-500" />
                        </div>
                        <div className="text-center">
                          <p className="text-gray-900 font-medium">Click to upload about image</p>
                          <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                        </div>
                      </label>

                      <input
                        id="aboutImage"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />

                      {/* Image Preview */}
                      {(selectedImage || formData.aboutImage) && (
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex flex-col sm:flex-row gap-4">
                            {/* Image Thumbnail */}
                            <div className="w-full sm:w-32 h-24 bg-white rounded border border-gray-300 overflow-hidden flex-shrink-0">
                              <img
                                src={selectedImage ? URL.createObjectURL(selectedImage) : formData.aboutImage}
                                alt="about image preview"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23f3f4f6"><rect width="100" height="100"/></svg>';
                                }}
                              />
                            </div>

                            {/* Image Info and Actions */}
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-800 mb-1 break-words">
                                {selectedImage ? `New: ${selectedImage.name}` : "Current about image"}
                              </p>

                              {selectedImage ? (
                                <p className="text-sm text-gray-500 mb-3">
                                  {(selectedImage.size / 1024 / 1024).toFixed(2)} MB • {selectedImage.type.split('/')[1].toUpperCase()}
                                </p>
                              ) : (
                                <p className="text-sm text-gray-500 mb-3">
                                  Existing image from server
                                </p>
                              )}

                              <div className="flex gap-2">
                                {selectedImage && (
                                  <button
                                    type="button"
                                    onClick={() => setSelectedImage(null)}
                                    className="px-3 py-1.5 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded border border-red-200 transition-colors duration-200"
                                  >
                                    Remove New
                                  </button>
                                )}

                                <label className="px-3 py-1.5 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded border border-gray-300 cursor-pointer transition-colors duration-200">
                                  {selectedImage ? 'Change' : 'Upload New'}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                  />
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </FormField>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
              <div className="text-sm text-slate-500">
                <p>All changes are saved automatically upon submission</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => router.push("/admin/dashboard")}
                  className="px-6 py-3 text-slate-700 hover:text-slate-900 border border-slate-300/80 rounded-xl hover:bg-slate-50/80 transition-all duration-200 hover:shadow font-medium"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-3 px-8 py-3 bg-black text-white rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.02] font-bold"
                >
                  <Save size={20} />
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
