"use client";

import { useState } from "react";
import ItemForm from "@/components/ItemForm";
import ItemList from "@/components/ItemList";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleItemAdded = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      {/* Background ambient light effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
      </div>

      <main className="relative max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-12 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500 mb-4">
            Dashboard
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Manage your items and interact with our AI assistant. A full-stack Next.js application powered by Prisma and Tailwind CSS.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-4">
            <div className="sticky top-8">
              <ItemForm onItemAdded={handleItemAdded} />
            </div>
          </div>

          {/* Right Column - List */}
          <div className="lg:col-span-8">
            <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-md shadow-xl shadow-black/5 min-h-[500px]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-white">Your Items</h2>
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full border border-blue-500/20">
                  Live Sync
                </span>
              </div>
              <ItemList refreshTrigger={refreshTrigger} />
            </div>
          </div>
        </div>
      </main>

      <Chatbot />
    </div>
  );
}
