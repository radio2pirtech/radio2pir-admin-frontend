"use client";

import { signIn } from "next-auth/react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { showToast } from "@/app/lib/toast";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  ChevronRight,
  Headphones,
  Radio,
  Activity,
  Lock,
  Mail,
  Eye,
  EyeOff
} from "lucide-react";

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<{
    email: string;
    password: string;
  }>();

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data: { email: string; password: string }) => {
    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (result?.error) {
        // Handle specific error messages
        if (result.error.includes("Email and password are required")) {
          showToast.error("Please enter both email and password");
        } else if (result.error.includes("Authentication failed")) {
          showToast.error("Invalid email or password");
        } else if (result.error.includes("Invalid login response")) {
          showToast.error("Server error - please try again later");
        } else {
          showToast.error(result.error || "Login failed - please check your credentials");
        }
      } else if (result?.ok) {
        showToast.success("Welcome back, Admin");
        // Use Next.js router for better navigation
        window.location.href = "/admin/dashboard";
      } else {
        showToast.error("Login failed - please try again");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      showToast.error("Network error - please check your connection and try again");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center font-sans selection:bg-indigo-100 w-full">
      
      {/* Main Container */}
      <div className="w-full min-h-screen flex flex-col md:flex-row">
        
        {/* Left Side: Immersive Visual Panel */}
        <div className="relative hidden lg:flex lg:w-1/2 bg-slate-900 items-center justify-center p-12 overflow-hidden">
          {/* Background Image with Parallax-like effect */}
          <Image 
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" 
            alt="Studio Background" 
            fill 
            className="object-cover opacity-50 scale-110 transition-transform duration-10000 hover:scale-100"
          />
          
          {/* Vibrant Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/40 via-slate-900/90 to-slate-950" />

          {/* Floating Glass Stats */}
          <div className="absolute top-12 left-12 z-20">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:rotate-12">
                <Image src="https://www.radio2pir.com/images/logotop1.png" alt="Logo" width={32} height={32} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase">Radio2Pir</span>
            </Link>
          </div>

          <div className="relative z-10 max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 backdrop-blur-md border border-white/10 rounded-full mb-6 text-indigo-300 text-xs font-bold uppercase tracking-widest">
              <Activity size={14} className="animate-pulse" /> Live System v2.4
            </div>
            <h2 className="text-6xl font-black text-white leading-none mb-6 tracking-tighter">
              COMMAND THE <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 italic">AIRWAVES.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed font-medium mb-8">
              The ultimate broadcast management suite. Real-time monitoring, AI-scheduling, and global distribution.
            </p>

            <div className="flex items-center gap-8">
                <div className="flex flex-col">
                    <span className="text-3xl font-black text-white">24/7</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Uptime Guarantee</span>
                </div>
                <div className="w-px h-10 bg-slate-700" />
                <div className="flex flex-col">
                    <span className="text-3xl font-black text-white">SSL</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secure Access</span>
                </div>
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="absolute bottom-12 left-12 z-20 flex items-center gap-4 opacity-50">
             <Radio className="text-white" size={20} />
             <Headphones className="text-white" size={20} />
             <ShieldCheck className="text-white" size={20} />
          </div>
        </div>

        {/* Right Side: Clean, Modern Form */}
        <div className="flex-1 flex flex-col justify-center items-center px-8 md:px-16 lg:px-24 bg-white">
          <div className="w-full max-w-[420px]">
            {/* Mobile Logo */}
            <div className="lg:hidden flex justify-center mb-8">
                <Image src="https://www.radio2pir.com/images/logotop1.png" alt="Logo" width={56} height={56} />
            </div>

            {/* Home Page Link */}
            <div className="mb-6 text-left">
              <Link href="/" className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors">
                ← Back to Home Page
              </Link>
            </div>

            <div className="mb-10 text-left">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Admin Login</h1>
              <p className="text-slate-500 font-medium">Please enter your verified credentials.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Work Email</label>
                <div className="relative group">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 flex justify-center text-slate-300 group-focus-within:text-indigo-600 transition-colors">
                    <Mail size={20} />
                  </div>
                  <input
                    type="email"
                    {...register("email", { required: "Email is required" })}
                    placeholder="name@radio2pir.com"
                    className="w-full bg-white border-b-2 border-slate-100 pl-12 pr-4 py-4 outline-none focus:border-indigo-600 transition-all text-slate-700 font-semibold placeholder:text-slate-300 placeholder:font-normal"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Password</label>
                  <Link href="#" className="text-[11px] font-black text-indigo-600 hover:text-indigo-800 transition-colors">RESET ACCESS?</Link>
                </div>
                <div className="relative group">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 flex justify-center text-slate-300 group-focus-within:text-indigo-600 transition-colors">
                    <Lock size={20} />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password", { required: "Password is required" })}
                    placeholder="••••••••••••"
                    className="w-full bg-white border-b-2 border-slate-100 pl-12 pr-12 py-4 outline-none focus:border-indigo-600 transition-all text-slate-700 font-semibold placeholder:text-slate-300"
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

              {/* Remember Me */}
              <div className="flex items-center gap-2 px-1">
                <input type="checkbox" className="w-4 h-4 accent-indigo-600 rounded border-slate-200" id="remember" />
                <label htmlFor="remember" className="text-xs font-bold text-slate-500 uppercase tracking-tighter cursor-pointer">Keep me authorized on this device</label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group relative flex items-center justify-center gap-3 bg-slate-900 text-white h-[64px] rounded-2xl font-black uppercase tracking-[0.15em] text-xs hover:bg-indigo-600 transition-all active:scale-[0.98] shadow-2xl shadow-slate-200"
              >
                {isSubmitting ? (
                  <AiOutlineLoading3Quarters className="animate-spin text-xl" />
                ) : (
                  <>
                    LOGIN TO DASHBOARD
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-12 pt-8 border-t border-slate-50 text-center">
              <p className="text-sm font-medium text-slate-400">
                New staff member? 
                <Link href="/admin/register" className="ml-2 text-indigo-600 font-black hover:underline underline-offset-8 transition-all">
                  NEW ACCOUNT
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
