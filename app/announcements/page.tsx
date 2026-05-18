"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  Megaphone,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Clock,
  Users,
  Send,
} from "lucide-react";

interface Announcement {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "update";
  audience: "all" | "users" | "admins";
  status: "active" | "scheduled" | "expired";
  createdAt: string;
  expiresAt: string;
}

const mockAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "Welcome to BharatOS",
    message: "We are excited to launch our AI Life OS platform. Explore all features!",
    type: "success",
    audience: "all",
    status: "active",
    createdAt: "2026-05-15",
    expiresAt: "2026-06-15",
  },
  {
    id: "2",
    title: "Scheduled Maintenance",
    message: "Platform will be under maintenance on Sunday 2AM-4AM IST.",
    type: "warning",
    audience: "all",
    status: "scheduled",
    createdAt: "2026-05-14",
    expiresAt: "2026-05-18",
  },
  {
    id: "3",
    title: "New AI Features Released",
    message: "Check out the new AI Life OS features including goal tracking and habit management.",
    type: "update",
    audience: "users",
    status: "active",
    createdAt: "2026-05-10",
    expiresAt: "2026-05-30",
  },
];

export default function AnnouncementsPage() {
  const { isLoggedIn } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  const [showModal, setShowModal] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    message: "",
    type: "info" as const,
    audience: "all" as const,
  });

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-500/20 text-green-400";
      case "warning":
        return "bg-yellow-500/20 text-yellow-400";
      case "update":
        return "bg-blue-500/20 text-blue-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400";
      case "scheduled":
        return "bg-yellow-500/20 text-yellow-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const deleteAnnouncement = (id: string) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      setAnnouncements(announcements.filter((a) => a.id !== id));
    }
  };

  const createAnnouncement = () => {
    const announcement: Announcement = {
      id: Date.now().toString(),
      ...newAnnouncement,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    };
    setAnnouncements([announcement, ...announcements]);
    setShowModal(false);
    setNewAnnouncement({ title: "", message: "", type: "info", audience: "all" });
  };

  return (
    <DashboardLayout>
      <div className="text-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Megaphone className="text-yellow-500" />
              Announcements
            </h1>
            <p className="text-gray-400 mt-1">Manage platform announcements</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
          >
            <Plus size={20} />
            New Announcement
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Total Announcements</p>
            <p className="text-2xl font-bold">{announcements.length}</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Active</p>
            <p className="text-2xl font-bold text-green-400">
              {announcements.filter((a) => a.status === "active").length}
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Scheduled</p>
            <p className="text-2xl font-bold text-yellow-400">
              {announcements.filter((a) => a.status === "scheduled").length}
            </p>
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div
              key={announcement.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
            >
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{announcement.title}</h3>
                    <span className={`px-2 py-1 rounded-lg text-xs ${getTypeBadge(announcement.type)}`}>
                      {announcement.type}
                    </span>
                    <span className={`px-2 py-1 rounded-lg text-xs ${getStatusBadge(announcement.status)}`}>
                      {announcement.status}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-4">{announcement.message}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {announcement.audience}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      Created: {announcement.createdAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      Expires: {announcement.expiresAt}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                    <Eye size={18} className="text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                    <Edit2 size={18} className="text-blue-400" />
                  </button>
                  <button
                    onClick={() => deleteAnnouncement(announcement.id)}
                    className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} className="text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-lg">
              <h2 className="text-xl font-semibold mb-6">Create Announcement</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Title</label>
                  <input
                    type="text"
                    value={newAnnouncement.title}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                    placeholder="Announcement title"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Message</label>
                  <textarea
                    value={newAnnouncement.message}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none resize-none"
                    placeholder="Announcement message"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Type</label>
                    <select
                      value={newAnnouncement.type}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, type: e.target.value as "info" | "warning" | "success" | "update" })}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                    >
                      <option value="info">Info</option>
                      <option value="success">Success</option>
                      <option value="warning">Warning</option>
                      <option value="update">Update</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Audience</label>
                    <select
                      value={newAnnouncement.audience}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, audience: e.target.value as "all" | "users" | "admins" })}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                    >
                      <option value="all">All Users</option>
                      <option value="users">Users Only</option>
                      <option value="admins">Admins Only</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={createAnnouncement}
                  className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Publish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
