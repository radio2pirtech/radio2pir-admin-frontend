"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Image,
  Info,
  Monitor,
  Mic,
  Video,
  MapPin,
  Layers,
  Calendar,
  Users,
  User,
  MessageSquare,
  Award,
  Radio,
  Mail,
  Palette
} from "lucide-react";

const menu = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
  { label: "Banner Management", icon: Image, href: "/admin/banner" },
  { label: "About Us Management", icon: Info, href: "/admin/about" },
  { label: "Display Board", icon: Monitor, href: "/admin/display-board" },
  { label: "Audio Podcasts", icon: Mic, href: "/admin/audio-podcast" },
  { label: "Video Podcasts", icon: Video, href: "/admin/video-podcast" },
  { label: "Outside Hoarding", icon: MapPin, href: "/admin/hoarding" },
  { label: "Ambient Media", icon: Layers, href: "/admin/ambient" },
  { label: "Shows & Programs", icon: Calendar, href: "/admin/shows" },
  { label: "Client & Partner", icon: Users, href: "/admin/clients" },
  { label: "Jockey (RJ) Management", icon: User, href: "/admin/rjs" },
  { label: "On-Air Schedule", icon: Calendar, href: "/admin/schedule" },
  { label: "Testimonial Management", icon: MessageSquare, href: "/admin/testimonials" },
  { label: "Achievement Management", icon: Award, href: "/admin/achievements" },
  { label: "Radio Channel", icon: Radio, href: "/admin/channel" },
  { label: "Contact & Enquiry", icon: Mail, href: "/admin/enquiries" },
  { label: "Design System", icon: Palette, href: "/admin/design" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className=" flex items-center justify-center">
             <img
                src="https://www.radio2pir.com/images/logotop1.png"
                alt="Radio 2PIR Logo"
                className="h-10"
              />
          </div>
          <span className="text-xl font-bold text-gray-900">Radio2Pir</span>
        </div>
      </div>

      <nav className="px-3 py-4 space-y-1">
        {menu.map((item) => {
          const active =
              pathname === item.href || pathname.startsWith(item.href + "/");

          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all duration-200
                ${active
                  ? "bg-black text-white font-semibold"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }
              `}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
