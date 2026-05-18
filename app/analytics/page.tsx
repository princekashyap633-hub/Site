"use client";

import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Activity,
  Clock,
  Globe,
} from "lucide-react";

const chartData = [
  { month: "Jan", users: 120, sessions: 450 },
  { month: "Feb", users: 180, sessions: 620 },
  { month: "Mar", users: 250, sessions: 890 },
  { month: "Apr", users: 310, sessions: 1100 },
  { month: "May", users: 420, sessions: 1450 },
  { month: "Jun", users: 550, sessions: 1800 },
];

const topCountries = [
  { country: "India", users: 4250, percentage: 68 },
  { country: "USA", users: 890, percentage: 14 },
  { country: "UK", users: 450, percentage: 7 },
  { country: "Canada", users: 320, percentage: 5 },
  { country: "Others", users: 340, percentage: 6 },
];

const metrics = [
  { name: "Total Users", value: "6,250", change: "+12.5%", up: true, icon: Users },
  { name: "Active Sessions", value: "1,847", change: "+8.2%", up: true, icon: Activity },
  { name: "Avg. Session Time", value: "24m 35s", change: "-2.1%", up: false, icon: Clock },
  { name: "Global Reach", value: "45", change: "+5", up: true, icon: Globe },
];

export default function AnalyticsPage() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const maxUsers = Math.max(...chartData.map((d) => d.users));

  return (
    <DashboardLayout>
      <div className="text-white">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-gray-400 mt-1">Track your platform growth and performance</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.name}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-600/20 rounded-xl">
                    <Icon size={24} className="text-blue-500" />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-sm font-medium ${
                      metric.up ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {metric.up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {metric.change}
                  </span>
                </div>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className="text-gray-400 text-sm mt-1">{metric.name}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Growth Chart */}
          <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-6">User Growth</h2>
            <div className="flex items-end justify-between h-64 gap-4">
              {chartData.map((data) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-blue-600 rounded-t-lg transition-all duration-500 hover:bg-blue-500"
                    style={{
                      height: `${(data.users / maxUsers) * 100}%`,
                      minHeight: "20px",
                    }}
                  />
                  <span className="text-gray-400 text-sm">{data.month}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-sm text-gray-400">
              <span>0</span>
              <span>{maxUsers} users</span>
            </div>
          </div>

          {/* Top Countries */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-6">Top Countries</h2>
            <div className="space-y-4">
              {topCountries.map((country) => (
                <div key={country.country}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{country.country}</span>
                    <span className="text-gray-400 text-sm">
                      {country.users.toLocaleString()} ({country.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 transition-all duration-500"
                      style={{ width: `${country.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sessions Over Time */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mt-6">
          <h2 className="text-xl font-semibold mb-6">Sessions Over Time</h2>
          <div className="grid grid-cols-6 gap-4">
            {chartData.map((data) => (
              <div key={data.month} className="text-center">
                <div className="bg-gray-800 rounded-xl p-4">
                  <p className="text-2xl font-bold text-green-400">{data.sessions}</p>
                  <p className="text-gray-400 text-sm mt-1">sessions</p>
                </div>
                <p className="text-gray-400 text-sm mt-2">{data.month}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
