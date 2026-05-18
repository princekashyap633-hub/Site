"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  User,
  Bell,
  Palette,
  Globe,
  Database,
  Save,
  Moon,
  Sun,
} from "lucide-react";

interface Settings {
  siteName: string;
  siteDescription: string;
  adminEmail: string;
  language: string;
  timezone: string;
  darkMode: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  weeklyReport: boolean;
  maintenanceMode: boolean;
}

export default function SettingsPage() {
  const { isLoggedIn, user } = useAuth();
  const [settings, setSettings] = useState<Settings>({
    siteName: "BharatOS",
    siteDescription: "AI Life OS Platform",
    adminEmail: "santosh@bharatos.in",
    language: "en",
    timezone: "Asia/Kolkata",
    darkMode: true,
    emailNotifications: true,
    pushNotifications: false,
    weeklyReport: true,
    maintenanceMode: false,
  });
  const [saved, setSaved] = useState(false);

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const ToggleSwitch = ({
    enabled,
    onChange,
  }: {
    enabled: boolean;
    onChange: () => void;
  }) => (
    <button
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-colors ${
        enabled ? "bg-blue-600" : "bg-gray-700"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
          enabled ? "translate-x-7" : "translate-x-1"
        }`}
      />
    </button>
  );

  return (
    <DashboardLayout>
      <div className="text-white max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-gray-400 mt-1">Manage your platform settings</p>
          </div>
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
              saved
                ? "bg-green-600 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            <Save size={20} />
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>

        {/* Profile Settings */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="text-blue-500" />
            <h2 className="text-xl font-semibold">Profile Settings</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Site Name</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Admin Email</label>
              <input
                type="email"
                value={settings.adminEmail}
                onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-400 mb-2">Site Description</label>
              <textarea
                value={settings.siteDescription}
                onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Palette className="text-purple-500" />
            <h2 className="text-xl font-semibold">Appearance</h2>
          </div>
          <div className="flex items-center justify-between py-4 border-b border-gray-800">
            <div className="flex items-center gap-3">
              {settings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-gray-400">Use dark theme across the platform</p>
              </div>
            </div>
            <ToggleSwitch
              enabled={settings.darkMode}
              onChange={() => setSettings({ ...settings, darkMode: !settings.darkMode })}
            />
          </div>
        </div>

        {/* Localization */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="text-green-500" />
            <h2 className="text-xl font-semibold">Localization</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Language</label>
              <select
                value={settings.language}
                onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="ta">Tamil</option>
                <option value="te">Telugu</option>
                <option value="mr">Marathi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Timezone</label>
              <select
                value={settings.timezone}
                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="Asia/Kolkata">India (IST)</option>
                <option value="America/New_York">US Eastern</option>
                <option value="Europe/London">UK (GMT)</option>
                <option value="Asia/Tokyo">Japan (JST)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="text-yellow-500" />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-800">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-gray-400">Receive updates via email</p>
              </div>
              <ToggleSwitch
                enabled={settings.emailNotifications}
                onChange={() =>
                  setSettings({ ...settings, emailNotifications: !settings.emailNotifications })
                }
              />
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-800">
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-gray-400">Receive browser push notifications</p>
              </div>
              <ToggleSwitch
                enabled={settings.pushNotifications}
                onChange={() =>
                  setSettings({ ...settings, pushNotifications: !settings.pushNotifications })
                }
              />
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">Weekly Report</p>
                <p className="text-sm text-gray-400">Get weekly analytics summary</p>
              </div>
              <ToggleSwitch
                enabled={settings.weeklyReport}
                onChange={() => setSettings({ ...settings, weeklyReport: !settings.weeklyReport })}
              />
            </div>
          </div>
        </div>

        {/* System */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Database className="text-red-500" />
            <h2 className="text-xl font-semibold">System</h2>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Maintenance Mode</p>
              <p className="text-sm text-gray-400">Put site in maintenance mode</p>
            </div>
            <ToggleSwitch
              enabled={settings.maintenanceMode}
              onChange={() =>
                setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })
              }
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
