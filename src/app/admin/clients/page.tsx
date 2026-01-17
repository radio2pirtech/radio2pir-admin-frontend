"use client";
import React, { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Upload, X, Save, User, Building, Trash2, Eye, Image as ImageIcon, Check, Plus, Download, Users, Shield, ChevronRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { toast, Toaster } from 'react-hot-toast';

interface ClientFormData {
  type: "client" | "partner";
  title: string;
  logos: File[];
}

interface ClientData {
  id: string;
  type: "client" | "partner";
  title: string;
  logoUrls: string[];
  createdAt: Date;
}



export default function ClientPage() {
  const [selectedClient, setSelectedClient] = useState<ClientData | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
    setValue
  } = useForm<ClientFormData>({
    defaultValues: {
      type: "client",
      title: "",
      logos: []
    }
  });

  const [clients, setClients] = useState<ClientData[]>([
    {
      id: "1",
      type: "client",
      title: "TechCorp Inc.",
      logoUrls: [
        "https://picsum.photos/200/200?random=1",
        "https://picsum.photos/200/200?random=2",
        "https://picsum.photos/200/200?random=3"
      ],
      createdAt: new Date("2024-01-15")
    },
    {
      id: "2",
      type: "partner",
      title: "Global Partners LLC",
      logoUrls: [
        "https://picsum.photos/200/200?random=4",
        "https://picsum.photos/200/200?random=5"
      ],
      createdAt: new Date("2024-01-10")
    },
    {
      id: "3",
      type: "client",
      title: "FutureTech Systems",
      logoUrls: [
        "https://picsum.photos/200/200?random=6"
      ],
      createdAt: new Date("2024-01-08")
    },
    {
      id: "4",
      type: "partner",
      title: "Strategic Alliance",
      logoUrls: [
        "https://picsum.photos/200/200?random=7",
        "https://picsum.photos/200/200?random=8",
        "https://picsum.photos/200/200?random=9",
        "https://picsum.photos/200/200?random=10"
      ],
      createdAt: new Date("2024-01-05")
    }
  ]);

  const [logoPreviews, setLogoPreviews] = useState<string[]>([]);
  const logos = watch("logos");
  const title = watch("title");

  // Handle logo previews
  useEffect(() => {
    const previews: string[] = [];
    if (logos && logos.length > 0) {
      logos.forEach((file: File) => {
        if (file instanceof File) {
          try {
            const url = URL.createObjectURL(file);
            previews.push(url);
          } catch (error) {
            console.error('Error creating object URL:', error);
          }
        }
      });
    }
    setLogoPreviews(previews);

    return () => {
      previews.forEach(url => URL.revokeObjectURL(url));
    };
  }, [logos]);



  const onSubmit = async (data: ClientFormData) => {
    if (!data.title.trim()) {
      toast.error("Please enter a title");
      return;
    }

    if (data.logos.length === 0) {
      toast.error("Please upload at least one logo");
      return;
    }

    const toastId = toast.loading("Saving client...");

    try {
      const newClient: ClientData = {
        id: Date.now().toString(),
        type: data.type,
        title: data.title,
        logoUrls: logoPreviews,
        createdAt: new Date()
      };

      setClients(prev => [newClient, ...prev]);
      resetForm();

      toast.success("Client/Partner saved successfully!", { id: toastId });
    } catch (error) {
      toast.error("Failed to save client. Please try again.", { id: toastId });
    }
  };

  const resetForm = () => {
    reset();
    setLogoPreviews([]);
  };

  const handleLogoChange = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return;

    const validFiles: File[] = [];
    const invalidFiles: string[] = [];

    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) {
        invalidFiles.push(file.name);
      } else if (file.size > 5 * 1024 * 1024) {
        invalidFiles.push(`${file.name} (too large)`);
      } else {
        validFiles.push(file);
      }
    });

    if (invalidFiles.length > 0) {
      toast.error(`Invalid files: ${invalidFiles.join(', ')}`);
    }

    if (validFiles.length > 0) {
      // Add new files to existing ones
      const currentLogos = watch("logos") || [];
      const updatedLogos = [...currentLogos, ...validFiles];
      setValue("logos", updatedLogos);
    }
  }, [setValue, watch]);

  const removeLogo = (index: number) => {
    const currentLogos = watch("logos") || [];
    const updatedLogos = currentLogos.filter((_, i) => i !== index);
    setValue("logos", updatedLogos);
  };

  const removeClient = (id: string) => {
    toast((t) => (
      <div className="space-y-3">
        <p className="font-medium">Are you sure you want to delete this client?</p>
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              setClients(prev => prev.filter(client => client.id !== id));
              toast.dismiss(t.id);
              toast.success("Client deleted successfully");
            }}
            className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    ), {
      duration: Infinity,
      position: 'top-center'
    });
  };

  const viewClientDetails = (client: ClientData) => {
    setSelectedClient(client);
    setIsViewModalOpen(true);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Sort clients by newest first
  const sortedClients = [...clients].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const exportData = () => {
    const dataStr = JSON.stringify(clients, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `clients-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Data exported successfully");
  };

  const stats = {
    totalClients: clients.filter(c => c.type === 'client').length,
    totalPartners: clients.filter(c => c.type === 'partner').length,
    totalLogos: clients.reduce((acc, client) => acc + client.logoUrls.length, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <Toaster position="top-right" />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Client & Partner Management
              </h1>
              <p className="text-gray-600">
                Upload multiple logos for each client/partner
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Clients</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalClients}</p>
                </div>
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Partners</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalPartners}</p>
                </div>
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Logos</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalLogos}</p>
                </div>
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column - Form */}
          <div className="xl:col-span-2 space-y-6">
            {/* Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
            >
            {/* Form Header */}
            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100 text-blue-600">
                    <Plus size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Add New Entry</h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Clear form
                </button>
              </div>
            </div>

              {/* Form Content */}
              <div className="p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Type <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="relative">
                        <input
                          type="radio"
                          value="client"
                          {...register("type", { required: "Please select a type" })}
                          className="sr-only peer"
                        />
                        <div className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 transition-all">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <span className="font-medium text-gray-900 block">Client</span>
                            <span className="text-xs text-gray-500">Regular business client</span>
                          </div>
                        </div>
                      </label>
                      <label className="relative">
                        <input
                          type="radio"
                          value="partner"
                          {...register("type", { required: "Please select a type" })}
                          className="sr-only peer"
                        />
                        <div className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer peer-checked:border-green-500 peer-checked:bg-green-50 transition-all">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <Building className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <span className="font-medium text-gray-900 block">Partner</span>
                            <span className="text-xs text-gray-500">Strategic partner</span>
                          </div>
                        </div>
                      </label>
                    </div>
                    {errors.type && (
                      <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                        <X size={14} /> {errors.type.message}
                      </p>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        {...register("title", {
                          required: "Title is required",
                          minLength: { value: 2, message: "Title must be at least 2 characters" }
                        })}
                        placeholder="Company name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500  focus:ring-blue-100 transition-all"
                      />
                      {title?.length > 0 && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <Check className="w-4 h-4 text-green-500" />
                        </div>
                      )}
                    </div>
                    {errors.title && (
                      <p className="text-red-500 text-sm mt-2">{errors.title.message}</p>
                    )}
                  </div>

                  {/* Multiple Logo Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Logos <span className="text-red-500">*</span>
                      <span className="text-xs text-gray-500 ml-2">Upload multiple logos</span>
                    </label>
                    
                    {/* Upload Area */}
                    <div className="space-y-4">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all group">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-8 h-8 mb-2 text-gray-400 group-hover:text-gray-500" />
                          <p className="text-sm text-gray-500 group-hover:text-gray-600">
                            <span className="font-medium">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            PNG, JPG, SVG up to 5MB each
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleLogoChange(e.target.files)}
                          className="hidden"
                        />
                      </label>

                      {/* Logo Previews */}
                      {logoPreviews.length > 0 && (
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">
                              {logoPreviews.length} logo{logoPreviews.length !== 1 ? 's' : ''} selected
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setValue("logos", []);
                                setLogoPreviews([]);
                              }}
                              className="text-sm text-red-500 hover:text-red-700"
                            >
                              Clear all
                            </button>
                          </div>
                          <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                            {logoPreviews.map((preview, index) => (
                              <div key={index} className="relative group">
                                <div className="aspect-square relative border border-gray-200 rounded-lg overflow-hidden bg-white">
                                  <Image
                                    src={preview}
                                    alt={`Logo ${index + 1}`}
                                    fill
                                    className="object-contain p-1"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeLogo(index)}
                                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <X size={10} />
                                </button>
                                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs py-0.5 px-1 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                                  Logo {index + 1}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {errors.logos && (
                      <p className="text-red-500 text-sm mt-2">Please upload at least one logo</p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-gray-200">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save size={16} />
                          Save Entry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>

          {/* Right Column - List */}
          <div className="space-y-6">
            {/* Clients List Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
            >
              {/* List Header */}
              <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">
                    All Entries ({sortedClients.length})
                  </h3>
                </div>
              </div>

              {/* List Content */}
              <div className="divide-y divide-gray-200 max-h-[calc(100vh-200px)] overflow-y-auto">
                {sortedClients.length === 0 ? (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500">No entries found</p>
                  </div>
                ) : (
                  sortedClients.map((client) => (
                    <motion.div
                      key={client.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group"
                      onClick={() => viewClientDetails(client)}
                    >
                      <div className="flex items-start gap-3">
                        {/* Logo Gallery */}
                        <div className="relative flex gap-1 flex-shrink-0">
                          {client.logoUrls.slice(0, 3).map((logoUrl, index) => (
                            <div 
                              key={index} 
                              className="w-10 h-10 relative rounded border border-gray-200 overflow-hidden bg-white"
                            >
                              <Image
                                src={logoUrl}
                                alt={`Logo ${index + 1}`}
                                fill
                                className="object-contain p-1"
                                sizes="40px"
                              />
                            </div>
                          ))}
                          {client.logoUrls.length > 3 && (
                            <div className="w-10 h-10 bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-xs text-gray-600 font-medium">
                              +{client.logoUrls.length - 3}
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 break-words">{client.title}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                                  client.type === 'client' 
                                    ? 'bg-blue-100 text-blue-800' 
                                    : 'bg-green-100 text-green-800'
                                }`}>
                                  {client.type === 'client' ? 'Client' : 'Partner'}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {client.logoUrls.length} logo{client.logoUrls.length !== 1 ? 's' : ''}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  viewClientDetails(client);
                                }}
                                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                                title="View details"
                              >
                                <Eye size={14} />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeClient(client.id);
                                }}
                                className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                                title="Delete"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-500">
                              {formatDate(client.createdAt)}
                            </span>
                            <ChevronRight className="w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-colors" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* View Modal */}
      <AnimatePresence>
        {isViewModalOpen && selectedClient && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedClient.title}</h2>
                    <p className="text-sm text-gray-500 mt-1">Complete details</p>
                  </div>
                  <button
                    onClick={() => setIsViewModalOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                    selectedClient.type === 'client' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {selectedClient.type === 'client' ? 'Client' : 'Partner'}
                  </span>
                  <span className="text-sm text-gray-600">
                    {selectedClient.logoUrls.length} logos • Added {formatDate(selectedClient.createdAt)}
                  </span>
                </div>
              </div>

              {/* Modal Content - Logo Gallery */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Logos ({selectedClient.logoUrls.length})</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {selectedClient.logoUrls.map((logoUrl, index) => (
                    <div key={index} className="group">
                      <div className="aspect-square relative border border-gray-200 rounded-lg overflow-hidden bg-white">
                        <Image
                          src={logoUrl}
                          alt={`Logo ${index + 1}`}
                          fill
                          className="object-contain p-2"
                          sizes="(max-width: 768px) 50vw, 25vw"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Logo {index + 1}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="border-t border-gray-200 p-6">
                <button
                  onClick={() => {
                    removeClient(selectedClient.id);
                    setIsViewModalOpen(false);
                  }}
                  className="w-full py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete Entry
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
