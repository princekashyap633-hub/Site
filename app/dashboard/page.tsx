"use client";

import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  Users,
  Brain,
  BarChart3,
  Shield,
  TrendingUp,
  Activity,
} from "lucide-react";

const stats = [
  { name: "Total Users", value: "1,234", icon: Users, change: "+12%" },
  { name: "AI Sessions", value: "5,678", icon: Brain, change: "+23%" },
  { name: "System Health", value: "99.9%", icon: Activity, change: "+0.1%" },
  { name: "Growth Rate", value: "45%", icon: TrendingUp, change: "+8%" },
];

const recentActivity = [
  { action: "User login", user: "SantoshAdmin", time: "2 min ago" },
  { action: "AI session started", user: "System", time: "5 min ago" },
  { action: "Security check completed", user: "System", time: "10 min ago" },
  { action: "Database backup", user: "System", time: "1 hour ago" },
];

export default function DashboardPage() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return (
    <DashboardLayout>
      <div className="text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Santosh</h1>
        <p className="text-gray-400 mb-8">Here is your AI Life OS overview</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.name}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-600/20 rounded-xl">
                    <Icon size={24} className="text-blue-500" />
                  </div>
                  <span className="text-green-500 text-sm font-medium">
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-gray-400 text-sm mt-1">{stat.name}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <button className="p-4 bg-blue-600/20 hover:bg-blue-600/30 rounded-xl transition-colors text-left">
                <Brain size={24} className="text-blue-500 mb-2" />
                <p className="font-medium">Start AI Session</p>
              </button>
              <button className="p-4 bg-green-600/20 hover:bg-green-600/30 rounded-xl transition-colors text-left">
                <Users size={24} className="text-green-500 mb-2" />
                <p className="font-medium">Manage Users</p>
              </button>
              <button className="p-4 bg-purple-600/20 hover:bg-purple-600/30 rounded-xl transition-colors text-left">
                <BarChart3 size={24} className="text-purple-500 mb-2" />
                <p className="font-medium">View Analytics</p>
              </button>
              <button className="p-4 bg-orange-600/20 hover:bg-orange-600/30 rounded-xl transition-colors text-left">
                <Shield size={24} className="text-orange-500 mb-2" />
                <p className="font-medium">Security Check</p>
              </button>
              <button className="p-4 bg-cyan-600/20 hover:bg-cyan-600/30 rounded-xl transition-colors text-left">
                <Activity size={24} className="text-cyan-500 mb-2" />
                <p className="font-medium">System Status</p>
              </button>
              <button className="p-4 bg-pink-600/20 hover:bg-pink-600/30 rounded-xl transition-colors text-left">
                <TrendingUp size={24} className="text-pink-500 mb-2" />
                <p className="font-medium">Growth Report</p>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0"
                >
                  <div>
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-gray-400 text-xs">{activity.user}</p>
                  </div>
                  <span className="text-gray-500 text-xs">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
