"use client";

import Sidebar from "./components/app-sidebar";
import Header from "./components/app-header";

export function Provider({ children }) {
  return (
    <div className="flex h-screen w-full bg-background">

      {/* Sidebar stays fixed on left */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* Header at top */}
        <Header />

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>

      </div>
    </div>
  );
}