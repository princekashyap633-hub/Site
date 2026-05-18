"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  Shield,
  Key,
  Lock,
  Smartphone,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  RefreshCw,
} from "lucide-react";

interface SecurityLog {
  id: string;
  action: string;
  ip: string;
  location: string;
  device: string;
  time: string;
  status: "success" | "failed";
}

const securityLogs: SecurityLog[] = [
  { id: "1", action: "Login successful", ip: "192.168.1.1", location: "Mumbai, India", device: "Chrome / Windows", time: "Just now", status: "success" },
  { id: "2", action: "Password changed", ip: "192.168.1.1", location: "Mumbai, India", device: "Chrome / Windows", time: "2 days ago", status: "success" },
  { id: "3", action: "Login failed", ip: "45.67.89.10", location: "Unknown", device: "Firefox / Linux", time: "3 days ago", status: "failed" },
  { id: "4", action: "2FA enabled", ip: "192.168.1.1", location: "Mumbai, India", device: "Chrome / Windows", time: "1 week ago", status: "success" },
  { id: "5", action: "API key generated", ip: "192.168.1.1", location: "Mumbai, India", device: "Chrome / Windows", time: "2 weeks ago", status: "success" },
];

const securityChecks = [
  { name: "Strong Password", status: true, description: "Your password meets security requirements" },
  { name: "Two-Factor Authentication", status: false, description: "Add extra layer of security" },
  { name: "Login Alerts", status: true, description: "Get notified of new logins" },
  { name: "Session Timeout", status: true, description: "Auto logout after 30 minutes" },
  { name: "IP Whitelist", status: false, description: "Restrict access to specific IPs" },
];

export default function SecurityPage() {
  const { isLoggedIn } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const securityScore = Math.round(
    (securityChecks.filter((c) => c.status).length / securityChecks.length) * 100
  );

  return (
    <DashboardLayout>
      <div className="text-white">
        <div className="mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Shield className="text-green-500" />
            Security
          </h1>
          <p className="text-gray-400 mt-1">Manage your account security settings</p>
        </div>

        {/* Security Score */}
        <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 rounded-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-gray-300 mb-1">Security Score</p>
              <p className="text-5xl font-bold">
                {securityScore}
                <span className="text-2xl text-gray-400">/100</span>
              </p>
              <p className="text-yellow-400 text-sm mt-2">
                Enable 2FA to improve your score
              </p>
            </div>
            <div className="w-32 h-32 relative">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-gray-800"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${securityScore * 3.52} 352`}
                  className="text-green-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Shield size={32} className="text-green-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Security Checks */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-6">Security Checklist</h2>
            <div className="space-y-4">
              {securityChecks.map((check, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    {check.status ? (
                      <CheckCircle size={20} className="text-green-500" />
                    ) : (
                      <XCircle size={20} className="text-yellow-500" />
                    )}
                    <div>
                      <p className="font-medium">{check.name}</p>
                      <p className="text-sm text-gray-400">{check.description}</p>
                    </div>
                  </div>
                  {!check.status && (
                    <button className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                      Enable
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Change Password */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Key className="text-yellow-500" />
              <h2 className="text-xl font-semibold">Change Password</h2>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Current Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors font-medium"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>

        {/* Two-Factor Authentication */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="text-blue-500" />
              <div>
                <h2 className="text-xl font-semibold">Two-Factor Authentication</h2>
                <p className="text-gray-400 text-sm">Add an extra layer of security to your account</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl transition-colors">
              Enable 2FA
            </button>
          </div>
        </div>

        {/* Security Logs */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mt-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-orange-500" />
              <h2 className="text-xl font-semibold">Security Logs</h2>
            </div>
            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left p-3 text-gray-400 font-medium">Action</th>
                  <th className="text-left p-3 text-gray-400 font-medium">IP Address</th>
                  <th className="text-left p-3 text-gray-400 font-medium">Location</th>
                  <th className="text-left p-3 text-gray-400 font-medium">Device</th>
                  <th className="text-left p-3 text-gray-400 font-medium">Time</th>
                  <th className="text-left p-3 text-gray-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {securityLogs.map((log) => (
                  <tr key={log.id} className="border-b border-gray-800 last:border-0">
                    <td className="p-3">{log.action}</td>
                    <td className="p-3 text-gray-400">{log.ip}</td>
                    <td className="p-3 text-gray-400">{log.location}</td>
                    <td className="p-3 text-gray-400">{log.device}</td>
                    <td className="p-3 text-gray-400">{log.time}</td>
                    <td className="p-3">
                      <span
                        className={`flex items-center gap-1 ${
                          log.status === "success" ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {log.status === "success" ? (
                          <CheckCircle size={16} />
                        ) : (
                          <XCircle size={16} />
                        )}
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
