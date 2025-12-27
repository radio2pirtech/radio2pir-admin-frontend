"use client";
import { Mic, Calendar, Users, User, Mail } from "lucide-react";

const cards = [
  { title: "Total Podcasts", value: "1,280", icon: Mic },
  { title: "Total Shows & Programs", value: "45", icon: Calendar },
  { title: "Total Clients & Partners", value: "180", icon: Users },
  { title: "Total Jockeys (RJs)", value: "22", icon: User },
  { title: "Total Service Requests", value: "78", icon: Mail },
];

const enquiries = [
  { date: "2023-10-26", name: "Alice Smith", service: "Outside Hoarding", status: "New", source: "Website" },
  { date: "2023-10-25", name: "Bob Johnson", service: "Ambient Media", status: "Pending", source: "Email" },
  { date: "2023-10-24", name: "Charlie Brown", service: "Podcast Ad", status: "Resolved", source: "Phone" },
  { date: "2023-10-23", name: "Diana Prince", service: "Video Podcast", status: "New", source: "Website" },
  { date: "2023-10-22", name: "Clark Kent", service: "Outside Hoarding", status: "Critical", source: "Email" },
];

const statusStyles: Record<string, string> = {
  New: "bg-purple-200 text-purple-900",
  Pending: "bg-yellow-200 text-yellow-900",
  Resolved: "bg-green-200 text-green-900",
  Critical: "bg-red-200 text-red-900",
};

export default function DashboardPage() {
  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-700">
          Overview of your radio platform activity
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.title}
              className="bg-white border border-gray-300 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-700 font-medium">{c.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {c.value}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-black">
                  <Icon className="text-white" size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Latest Enquiries */}
      <div className="bg-white border border-gray-300 rounded-xl p-6 mb-8 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg text-gray-900">
            Latest Enquiries
          </h2>
          <button className="text-sm text-purple-700 hover:underline">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-800 border-b border-gray-300">
              <tr>
                <th className="text-left py-3 px-2">Date</th>
                <th className="text-left py-3 px-2">Name</th>
                <th className="text-left py-3 px-2">Service</th>
                <th className="text-left py-3 px-2">Status</th>
                <th className="text-left py-3 px-2">Source</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((e, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-200 last:border-none hover:bg-gray-100 transition"
                >
                  <td className="py-3 px-2 text-gray-800">{e.date}</td>
                  <td className="py-3 px-2 font-semibold text-gray-900">
                    {e.name}
                  </td>
                  <td className="py-3 px-2 text-gray-800">{e.service}</td>
                  <td className="py-3 px-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[e.status]}`}
                    >
                      {e.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-gray-800">{e.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-gray-300 rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">
            Podcast Upload Trends
          </h3>
          <div className="h-56 flex items-center justify-center text-gray-700">
            Chart component goes here
          </div>
        </div>

        <div className="bg-white border border-gray-300 rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">
            Recent Activities
          </h3>
          <ul className="space-y-4 text-sm">
            <li>
              <p className="font-semibold text-gray-900">
                Admin updated About Us
              </p>
              <p className="text-gray-700 text-xs">2 hours ago</p>
            </li>
            <li>
              <p className="font-semibold text-gray-900">
                New enquiry received
              </p>
              <p className="text-gray-700 text-xs">5 hours ago</p>
            </li>
            <li>
              <p className="font-semibold text-gray-900">
                Podcast uploaded
              </p>
              <p className="text-gray-700 text-xs">Yesterday</p>
            </li>
          </ul>
        </div>
      </div>
    </>
 
  );
}
