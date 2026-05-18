"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) {
      setError("Invalid User ID or Password");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-900 text-white font-sans">
      <div className="bg-gray-900 p-10 rounded-2xl w-[380px] shadow-2xl border border-gray-800">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">BharatOS</h1>
          <p className="text-gray-400">AI Life OS Platform</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-2">Admin ID</label>
            <input
              type="text"
              placeholder="Enter Admin ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full p-3 mt-2 rounded-xl bg-blue-600 text-white font-bold cursor-pointer hover:bg-blue-700 transition-colors"
          >
            Login to Dashboard
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Secure Admin Access Only
        </p>
      </div>
    </div>
  );
}
