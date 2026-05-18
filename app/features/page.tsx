"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  Puzzle,
  ToggleLeft,
  ToggleRight,
  AlertCircle,
  CheckCircle,
  Clock,
  Zap,
} from "lucide-react";

interface Feature {
  id: string;
  name: string;
  description: string;
  category: "core" | "ai" | "experimental" | "premium";
  enabled: boolean;
  status: "stable" | "beta" | "alpha";
  usageCount: number;
}

const mockFeatures: Feature[] = [
  {
    id: "1",
    name: "AI Life OS",
    description: "Core AI-powered life management system with goals and habits",
    category: "ai",
    enabled: true,
    status: "stable",
    usageCount: 1250,
  },
  {
    id: "2",
    name: "User Analytics",
    description: "Track user behavior and platform metrics",
    category: "core",
    enabled: true,
    status: "stable",
    usageCount: 890,
  },
  {
    id: "3",
    name: "AI Insights",
    description: "AI-powered recommendations and suggestions",
    category: "ai",
    enabled: true,
    status: "beta",
    usageCount: 450,
  },
  {
    id: "4",
    name: "Voice Commands",
    description: "Control the platform using voice commands",
    category: "experimental",
    enabled: false,
    status: "alpha",
    usageCount: 0,
  },
  {
    id: "5",
    name: "Advanced Reporting",
    description: "Generate detailed PDF reports",
    category: "premium",
    enabled: true,
    status: "stable",
    usageCount: 320,
  },
  {
    id: "6",
    name: "Two-Factor Auth",
    description: "Enhanced security with 2FA",
    category: "core",
    enabled: true,
    status: "stable",
    usageCount: 780,
  },
  {
    id: "7",
    name: "AI Chat Assistant",
    description: "Interactive AI chatbot for queries",
    category: "ai",
    enabled: false,
    status: "beta",
    usageCount: 0,
  },
  {
    id: "8",
    name: "Dark Mode",
    description: "Toggle between light and dark themes",
    category: "core",
    enabled: true,
    status: "stable",
    usageCount: 2100,
  },
];

export default function FeaturesPage() {
  const { isLoggedIn } = useAuth();
  const [features, setFeatures] = useState<Feature[]>(mockFeatures);
  const [filter, setFilter] = useState<string>("all");

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const toggleFeature = (featureId: string) => {
    setFeatures(
      features.map((feature) =>
        feature.id === featureId
          ? { ...feature, enabled: !feature.enabled }
          : feature
      )
    );
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "core":
        return "bg-blue-500/20 text-blue-400";
      case "ai":
        return "bg-purple-500/20 text-purple-400";
      case "experimental":
        return "bg-orange-500/20 text-orange-400";
      case "premium":
        return "bg-yellow-500/20 text-yellow-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "stable":
        return <CheckCircle size={14} className="text-green-400" />;
      case "beta":
        return <Clock size={14} className="text-yellow-400" />;
      case "alpha":
        return <AlertCircle size={14} className="text-orange-400" />;
      default:
        return null;
    }
  };

  const filteredFeatures = filter === "all" 
    ? features 
    : features.filter((f) => f.category === filter);

  return (
    <DashboardLayout>
      <div className="text-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Puzzle className="text-purple-500" />
              Feature Flags
            </h1>
            <p className="text-gray-400 mt-1">Enable or disable platform features</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Total Features</p>
            <p className="text-2xl font-bold">{features.length}</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Enabled</p>
            <p className="text-2xl font-bold text-green-400">
              {features.filter((f) => f.enabled).length}
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Disabled</p>
            <p className="text-2xl font-bold text-red-400">
              {features.filter((f) => !f.enabled).length}
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Beta Features</p>
            <p className="text-2xl font-bold text-yellow-400">
              {features.filter((f) => f.status === "beta").length}
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "core", "ai", "experimental", "premium"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl capitalize transition-colors ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFeatures.map((feature) => (
            <div
              key={feature.id}
              className={`bg-gray-900 border rounded-2xl p-6 transition-all ${
                feature.enabled ? "border-gray-800" : "border-gray-800 opacity-60"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${feature.enabled ? "bg-blue-600/20" : "bg-gray-800"}`}>
                    <Zap size={20} className={feature.enabled ? "text-blue-400" : "text-gray-500"} />
                  </div>
                  <div>
                    <h3 className="font-semibold flex items-center gap-2">
                      {feature.name}
                      {getStatusIcon(feature.status)}
                    </h3>
                    <span className={`text-xs px-2 py-0.5 rounded-lg ${getCategoryBadge(feature.category)}`}>
                      {feature.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => toggleFeature(feature.id)}
                  className={`p-1 rounded-lg transition-colors ${
                    feature.enabled ? "text-green-500" : "text-gray-500"
                  }`}
                >
                  {feature.enabled ? (
                    <ToggleRight size={32} />
                  ) : (
                    <ToggleLeft size={32} />
                  )}
                </button>
              </div>
              <p className="text-gray-400 text-sm mb-4">{feature.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  Status: <span className="capitalize">{feature.status}</span>
                </span>
                <span className="text-gray-500">
                  Usage: {feature.usageCount.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Warning */}
        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="text-yellow-500 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-yellow-400">Admin Notice</h3>
              <p className="text-gray-400 text-sm mt-1">
                Disabling core features may affect user experience. Experimental features are still in development and may be unstable. Changes are applied immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
