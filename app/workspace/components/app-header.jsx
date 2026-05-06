"use client";

import { UserButton } from "@clerk/nextjs";
import { Search, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full h-16 border-b border-border bg-background flex items-center justify-between px-6">
      
      {/* Left: Page title / breadcrumb */}
      <div className="flex flex-col">
        <h1 className="text-sm font-semibold text-foreground">
          Workspace
        </h1>
        <p className="text-xs text-muted-foreground">
          Learn, build, and explore AI tools
        </p>
      </div>

     

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        
      

        {/* User */}
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  );
}