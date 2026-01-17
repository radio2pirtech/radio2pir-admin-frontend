"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";

import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { showToast } from "@/app/lib/toast";
import { authService } from "@/app/services/api/authService";
import Image from "next/image";
import Link from "next/link";
import {
  UserPlus,
  ShieldCheck,
  ChevronRight,
  Music,
  Mic2,
  Lock,
  Mail,
  User,
  CheckCircle2,
  Eye,
  EyeOff
} from "lucide-react";

export default function RegisterPage() {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, reset } = useForm<{
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
  }>();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const password = watch("password");

  const onSubmit = async (data: { name: string; email: string; password: string; password_confirmation: string }) => {
    if (data.password !== data.password_confirmation) {
      showToast.error("Passwords do not match");
      return;
    }

    try {
      await authService.register({
        name: data.name,
        email: data.email,
        password: data.password,
        password_confirmation: data.password_confirmation
      });
      showToast.success("Registration successful! Redirecting to login page...");
      // Redirect to login page after successful registration
      window.location.href = "/admin/login";
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Registration failed";
      showToast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center font-sans selection:bg-emerald-100 w-full">
      <div className="w-full min-h-screen flex flex-col md:flex-row">
        
        {/* Left Side: Immersive Visual Panel (Same as Login) */}
        <div className="relative hidden lg:flex lg:w-1/2 bg-slate-900 items-center justify-center p-12 overflow-hidden">
          <Image 
            src="https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?q=80&w=2069&auto=format&fit=crop" 
            alt="Radio Equipment" 
            fill 
            className="object-cover opacity-40 scale-110 transition-transform duration-10000 hover:scale-100"
          />
          
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/40 via-slate-900/90 to-slate-950" />

          {/* Floating Branding */}
          <div className="absolute top-12 left-12 z-20">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:rotate-12">
                <Image src="https://www.radio2pir.com/images/logotop1.png" alt="Logo" width={32} height={32} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase">Radio2Pir</span>
            </Link>
          </div>

          <div className="relative z-10 max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 backdrop-blur-md border border-white/10 rounded-full mb-6 text-emerald-300 text-xs font-bold uppercase tracking-widest">
              <UserPlus size={14} /> Join the Broadcast Team
            </div>
            <h2 className="text-6xl font-black text-white leading-none mb-6 tracking-tighter">
              START YOUR <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 italic">JOURNEY.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed font-medium mb-8">
              Apply for administrative access to manage playlists, track analytics, and control the global stream.
            </p>

            <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/80 font-medium">
                    <CheckCircle2 className="text-emerald-400" size={20} />
                    <span>Personalized Admin Dashboard</span>
                </div>
                <div className="flex items-center gap-3 text-white/80 font-medium">
                    <CheckCircle2 className="text-emerald-400" size={20} />
                    <span>Real-time Listener Metrics</span>
                </div>
            </div>
          </div>

          {/* Bottom Branding Icons */}
          <div className="absolute bottom-12 left-12 z-20 flex items-center gap-4 opacity-50">
             <Mic2 className="text-white" size={20} />
             <Music className="text-white" size={20} />
             <ShieldCheck className="text-white" size={20} />
          </div>
        </div>

        {/* Right Side: Clean Form */}
        <div className="flex-1 flex flex-col justify-center items-center px-8 md:px-16 lg:px-24 bg-white">
          <div className="w-full max-w-[460px] py-12">
            
            <div className="lg:hidden flex justify-center mb-8">
                <Image src="https://www.radio2pir.com/images/logotop1.png" alt="Logo" width={56} height={56} />
            </div>

            <div className="mb-10 text-left">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Create Profile</h1>
              <p className="text-slate-500 font-medium">Fill in the details to request admin access.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

              {/* Name Field */}
              <div className="space-y-1">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
                <div className="relative group">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 flex justify-center text-slate-300 group-focus-within:text-emerald-600 transition-colors">
                    <User size={20} />
                  </div>
                  <input
                    type="text"
                    {...register("name", { required: "Name is required" })}
                    placeholder="Enter your full name"
                    className="w-full bg-white border-b-2 border-slate-100 pl-12 pr-4 py-3 outline-none focus:border-emerald-600 transition-all text-slate-700 font-semibold placeholder:text-slate-300 placeholder:font-normal"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              {/* Email Field */}
              <div className="space-y-1">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Work Email</label>
                <div className="relative group">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 flex justify-center text-slate-300 group-focus-within:text-emerald-600 transition-colors">
                    <Mail size={20} />
                  </div>
                  <input
                    type="email"
                    {...register("email", { required: "Email is required" })}
                    placeholder="admin@radio2pir.com"
                    className="w-full bg-white border-b-2 border-slate-100 pl-12 pr-4 py-3 outline-none focus:border-emerald-600 transition-all text-slate-700 font-semibold placeholder:text-slate-300 placeholder:font-normal"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              {/* Password Fields Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Password</label>
                  <div className="relative group">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-10 flex justify-center text-slate-300 group-focus-within:text-emerald-600 transition-colors">
                      <Lock size={18} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      {...register("password", { required: "Password is required" })}
                      placeholder="••••••••"
                      className="w-full bg-white border-b-2 border-slate-100 pl-10 pr-12 py-3 outline-none focus:border-emerald-600 transition-all text-slate-700 font-semibold placeholder:text-slate-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Confirm</label>
                  <div className="relative group">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-10 flex justify-center text-slate-300 group-focus-within:text-emerald-600 transition-colors">
                      <ShieldCheck size={18} />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      {...register("password_confirmation", {
                        required: "The password confirmation field is required.",
                        validate: (value) => value === password || "Passwords do not match"
                      })}
                      placeholder="••••••••"
                      className="w-full bg-white border-b-2 border-slate-100 pl-10 pr-12 py-3 outline-none focus:border-emerald-600 transition-all text-slate-700 font-semibold placeholder:text-slate-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password_confirmation && <p className="text-red-500 text-xs mt-1">{errors.password_confirmation.message}</p>}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group relative flex items-center justify-center gap-3 bg-slate-900 text-white h-[64px] rounded-2xl font-black uppercase tracking-[0.15em] text-xs hover:bg-emerald-600 transition-all active:scale-[0.98] shadow-2xl shadow-slate-200 mt-4"
              >
                {isSubmitting ? (
                  <AiOutlineLoading3Quarters className="animate-spin text-xl" />
                ) : (
                  <>
                    Request Admin Access
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-slate-50 text-center">
              <p className="text-sm font-medium text-slate-400">
                Already part of the team? 
                <Link href="/admin/auth/login" className="ml-2 text-emerald-600 font-black hover:underline underline-offset-8 transition-all">
                  LOG IN HERE
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
