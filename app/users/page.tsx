"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  UserPlus,
  Search,
  MoreVertical,
  Ban,
  Trash2,
  Shield,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "moderator";
  status: "active" | "blocked";
  lastActive: string;
}

const mockUsers: User[] = [
  { id: "1", name: "Santosh Admin", email: "santosh@bharatos.in", role: "admin", status: "active", lastActive: "Just now" },
  { id: "2", name: "Rahul Kumar", email: "rahul@gmail.com", role: "user", status: "active", lastActive: "5 min ago" },
  { id: "3", name: "Priya Singh", email: "priya@gmail.com", role: "user", status: "active", lastActive: "1 hour ago" },
  { id: "4", name: "Amit Sharma", email: "amit@gmail.com", role: "moderator", status: "blocked", lastActive: "2 days ago" },
  { id: "5", name: "Neha Patel", email: "neha@gmail.com", role: "user", status: "active", lastActive: "3 hours ago" },
];

export default function UsersPage() {
  const { isLoggedIn } = useAuth();
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleBlock = (userId: string) => {
    setUsers(
      users.map((user) =>
        user.id === userId
          ? { ...user, status: user.status === "active" ? "blocked" : "active" }
          : user
      )
    );
  };

  const deleteUser = (userId: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== userId));
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-500/20 text-red-400";
      case "moderator":
        return "bg-yellow-500/20 text-yellow-400";
      default:
        return "bg-blue-500/20 text-blue-400";
    }
  };

  return (
    <DashboardLayout>
      <div className="text-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">User Management</h1>
            <p className="text-gray-400 mt-1">Manage all registered users</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors">
            <UserPlus size={20} />
            Add User
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Users Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left p-4 text-gray-400 font-medium">User</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Role</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Status</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Last Active</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-gray-400 text-sm">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`flex items-center gap-2 ${user.status === "active" ? "text-green-400" : "text-red-400"}`}>
                        {user.status === "active" ? <CheckCircle size={16} /> : <XCircle size={16} />}
                        {user.status}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400">{user.lastActive}</td>
                    <td className="p-4">
                      <div className="relative">
                        <button
                          onClick={() => setSelectedUser(selectedUser === user.id ? null : user.id)}
                          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          <MoreVertical size={20} />
                        </button>
                        {selectedUser === user.id && (
                          <div className="absolute right-0 top-full mt-2 w-48 bg-gray-800 border border-gray-700 rounded-xl shadow-xl z-10">
                            <button
                              onClick={() => {
                                toggleBlock(user.id);
                                setSelectedUser(null);
                              }}
                              className="flex items-center gap-2 w-full px-4 py-3 hover:bg-gray-700 text-left"
                            >
                              <Ban size={16} />
                              {user.status === "active" ? "Block User" : "Unblock User"}
                            </button>
                            <button
                              onClick={() => {
                                setSelectedUser(null);
                              }}
                              className="flex items-center gap-2 w-full px-4 py-3 hover:bg-gray-700 text-left"
                            >
                              <Shield size={16} />
                              Change Role
                            </button>
                            <button
                              onClick={() => {
                                deleteUser(user.id);
                                setSelectedUser(null);
                              }}
                              className="flex items-center gap-2 w-full px-4 py-3 hover:bg-gray-700 text-red-400 text-left"
                            >
                              <Trash2 size={16} />
                              Delete User
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Total Users</p>
            <p className="text-2xl font-bold">{users.length}</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Active Users</p>
            <p className="text-2xl font-bold text-green-400">
              {users.filter((u) => u.status === "active").length}
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">Blocked Users</p>
            <p className="text-2xl font-bold text-red-400">
              {users.filter((u) => u.status === "blocked").length}
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
