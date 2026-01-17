"use client";
import { Radio, Headphones, Activity } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminLoading() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing...");
  const [waveHeights, setWaveHeights] = useState<number[]>([]);

  useEffect(() => {
    // Generate wave heights on client side
    const heights = [...Array(8)].map(() => 20 + Math.random() * 60);
    setWaveHeights(heights);

    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + Math.random() * 12));
    }, 400);

    const statusMessages = [
      "Connecting to Studio...",
      "Syncing Audio Modules...",
      "Authenticating Session...",
      "Welcome to Radio 2 Pi R",
    ];

    let statusIndex = 0;
    const statusTimer = setInterval(() => {
      setStatus(statusMessages[statusIndex]);
      statusIndex = (statusIndex + 1) % statusMessages.length;
    }, 1000);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
    };
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9FAFB] relative overflow-hidden">
      {/* Soft Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-red-100 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-gray-200 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Card with Glassmorphism */}
        <div className="relative mb-10">
          {/* Animated Outer Pulse */}
          <div className="absolute inset-0 rounded-[3rem] bg-red-500/10 animate-pulse blur-xl"></div>
          
          <div className="relative w-44 h-44 bg-white border border-white shadow-[0_20px_50px_rgba(0,0,0,0.04)] rounded-[2.5rem] flex items-center justify-center p-8 overflow-hidden">
            <img 
              src="https://www.radio2pir.com/images/logotop1.png" 
              alt="Radio 2PIR" 
              className="w-full h-auto object-contain z-10"
            />
            
            {/* Subtle Sound Wave Animation in Background of Card */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-1 opacity-20 h-12">
               {waveHeights.map((height, i) => (
                 <div key={i} className="w-1 bg-red-600 rounded-t-full animate-wave" style={{ height: `${height}%`, animationDelay: `${i * 0.1}s` }}></div>
               ))}
            </div>
          </div>

          {/* Premium "Live" Tag */}
          <div className="absolute -top-3 -right-3 bg-red-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg shadow-red-200 flex items-center gap-2 tracking-widest border-2 border-white">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-100 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            LIVE
          </div>
        </div>

        {/* Brand Content */}
        <div className="text-center w-72">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter">
              RADIO <span className="text-red-600">2 PI R</span>
            </h1>
            <p className="text-gray-400 text-[10px] tracking-[0.4em] uppercase font-bold mt-1">
              Mumbai's Pulse
            </p>
          </div>

          {/* Progress Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-wider">
              <span className="text-gray-500 transition-all duration-500">{status}</span>
              <span className="text-red-600 font-mono">{Math.round(progress)}%</span>
            </div>

            {/* Ultra-Slim Modern Progress Bar */}
            <div className="relative h-1 w-full bg-gray-200 rounded-full overflow-hidden p-[0.5px]">
              <div 
                className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(220,38,38,0.4)]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* Footer Icons */}
            <div className="flex justify-center items-center gap-6 pt-6 text-gray-300">
               <Activity className="w-4 h-4" />
               <Headphones className="w-4 h-4" />
               <Radio className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(0.5); }
          50% { transform: scaleY(1.2); }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
