"use client";

import { Sidebar } from "@/app/components/Sidebar";
import { Header } from "@/app/components/Header";
import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation"; // Added usePathname
import { useEffect } from "react";
import AdminLoading from "./loading";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  // Define routes that should NOT have the sidebar/header
  const isAuthPage = pathname === "/admin/login" || pathname === "/admin/register";

  useEffect(() => {
    if (status === "loading") return;
    // Only redirect to login if we aren't already on an auth page
    if (!session && !isAuthPage) {
      router.push("/admin/login");
    }
  }, [status, session, router, isAuthPage]);

  // Show loading only for protected routes
  if (status === "loading" && !isAuthPage) {
    return <AdminLoading />;
  }

  // IF it's a login or register page, return children WITHOUT the sidebar/header
  if (isAuthPage) {
    return <>{children}</>;
  }

  // Standard Admin Layout with Sidebar/Header
return (
  <div className="flex h-screen overflow-hidden bg-gray-50">
    {/* Sidebar (fixed height / full screen) */}
    <Sidebar />

    {/* Right content column */}
    <div className="flex-1 flex flex-col">
      {/* Header — stays visible */}
      <Header />

      {/* Main area — ONLY this scrolls */}
      <main className="flex-1 overflow-y-auto bg-[#f8f9fa] p-6">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  </div>
);

}
