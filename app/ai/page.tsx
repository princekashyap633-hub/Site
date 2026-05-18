"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import DashboardLayout from "@/components/dashboard-layout";
import LoginPage from "@/components/login-page";
import {
  Brain,
  Target,
  Heart,
  Calendar,
  TrendingUp,
  Lightbulb,
  CheckCircle2,
  Plus,
  Sparkles,
} from "lucide-react";

interface Goal {
  id: string;
  title: string;
  category: "health" | "career" | "personal" | "finance";
  progress: number;
  deadline: string;
}

interface Habit {
  id: string;
  name: string;
  streak: number;
  completed: boolean;
}

const mockGoals: Goal[] = [
  { id: "1", title: "Learn Machine Learning", category: "career", progress: 65, deadline: "Dec 2026" },
  { id: "2", title: "Exercise 5x per week", category: "health", progress: 80, deadline: "Ongoing" },
  { id: "3", title: "Save 5 Lakh Rupees", category: "finance", progress: 40, deadline: "Mar 2027" },
  { id: "4", title: "Read 24 Books", category: "personal", progress: 50, deadline: "Dec 2026" },
];

const mockHabits: Habit[] = [
  { id: "1", name: "Morning Meditation", streak: 15, completed: true },
  { id: "2", name: "Daily Exercise", streak: 8, completed: false },
  { id: "3", name: "Read for 30 mins", streak: 22, completed: true },
  { id: "4", name: "Drink 3L Water", streak: 5, completed: false },
  { id: "5", name: "No Social Media before 10am", streak: 3, completed: true },
];

const aiSuggestions = [
  "Based on your sleep data, try going to bed 30 minutes earlier for better productivity.",
  "You have been consistent with reading. Consider increasing to 45 minutes per day.",
  "Your exercise streak is at risk. Schedule a workout for tomorrow morning.",
  "Financial goal progress is slow. Consider automating monthly savings.",
];

export default function AILifeOSPage() {
  const { isLoggedIn } = useAuth();
  const [habits, setHabits] = useState<Habit[]>(mockHabits);
  const [activeTab, setActiveTab] = useState<"goals" | "habits" | "ai">("goals");

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const toggleHabit = (habitId: string) => {
    setHabits(
      habits.map((habit) =>
        habit.id === habitId ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "health":
        return <Heart size={16} className="text-red-400" />;
      case "career":
        return <TrendingUp size={16} className="text-blue-400" />;
      case "finance":
        return <Target size={16} className="text-green-400" />;
      default:
        return <Lightbulb size={16} className="text-yellow-400" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "health":
        return "bg-red-500";
      case "career":
        return "bg-blue-500";
      case "finance":
        return "bg-green-500";
      default:
        return "bg-yellow-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="text-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Brain className="text-blue-500" />
              AI Life OS
            </h1>
            <p className="text-gray-400 mt-1">Your AI-powered life management system</p>
          </div>
        </div>

        {/* Life Score */}
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-gray-300 mb-1">Your Life Score</p>
              <p className="text-5xl font-bold">78<span className="text-2xl text-gray-400">/100</span></p>
              <p className="text-green-400 text-sm mt-2">+5 points from last week</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <p className="text-2xl font-bold text-red-400">82</p>
                <p className="text-xs text-gray-400">Health</p>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <p className="text-2xl font-bold text-blue-400">75</p>
                <p className="text-xs text-gray-400">Career</p>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <p className="text-2xl font-bold text-green-400">68</p>
                <p className="text-xs text-gray-400">Finance</p>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl">
                <p className="text-2xl font-bold text-yellow-400">85</p>
                <p className="text-xs text-gray-400">Personal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-gray-900 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab("goals")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "goals" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            Goals
          </button>
          <button
            onClick={() => setActiveTab("habits")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "habits" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            Habits
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
              activeTab === "ai" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <Sparkles size={16} />
            AI Insights
          </button>
        </div>

        {/* Goals Tab */}
        {activeTab === "goals" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Your Goals</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors">
                <Plus size={20} />
                Add Goal
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockGoals.map((goal) => (
                <div key={goal.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(goal.category)}
                      <span className="text-gray-400 text-sm capitalize">{goal.category}</span>
                    </div>
                    <span className="text-gray-400 text-sm flex items-center gap-1">
                      <Calendar size={14} />
                      {goal.deadline}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-4">{goal.title}</h3>
                  <div className="relative">
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getCategoryColor(goal.category)} transition-all duration-500`}
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-400 mt-2 block">{goal.progress}% complete</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Habits Tab */}
        {activeTab === "habits" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Daily Habits</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors">
                <Plus size={20} />
                Add Habit
              </button>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
              {habits.map((habit) => (
                <div
                  key={habit.id}
                  className="flex items-center justify-between p-4 border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleHabit(habit.id)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        habit.completed
                          ? "bg-green-500 border-green-500"
                          : "border-gray-600 hover:border-gray-400"
                      }`}
                    >
                      {habit.completed && <CheckCircle2 size={16} className="text-white" />}
                    </button>
                    <span className={habit.completed ? "line-through text-gray-500" : ""}>
                      {habit.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-400 text-sm font-medium">
                      {habit.streak} day streak
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-green-400">
                  {habits.filter((h) => h.completed).length}
                </p>
                <p className="text-gray-400 text-sm">Completed Today</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-blue-400">{habits.length}</p>
                <p className="text-gray-400 text-sm">Total Habits</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-orange-400">
                  {Math.max(...habits.map((h) => h.streak))}
                </p>
                <p className="text-gray-400 text-sm">Best Streak</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-purple-400">
                  {Math.round((habits.filter((h) => h.completed).length / habits.length) * 100)}%
                </p>
                <p className="text-gray-400 text-sm">Completion Rate</p>
              </div>
            </div>
          </div>
        )}

        {/* AI Insights Tab */}
        {activeTab === "ai" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Sparkles className="text-yellow-400" />
                AI Insights & Recommendations
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-yellow-500/20 rounded-xl">
                      <Lightbulb size={24} className="text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-gray-300 leading-relaxed">{suggestion}</p>
                      <button className="mt-4 text-blue-400 text-sm hover:underline">
                        Take Action
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Chat */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mt-8">
              <h3 className="text-lg font-semibold mb-4">Ask AI Assistant</h3>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Ask anything about your goals, habits, or life optimization..."
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                />
                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center gap-2">
                  <Brain size={20} />
                  Ask AI
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
