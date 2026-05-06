"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  BookOpen,
  Sparkles,
  User,
  Menu,
  X
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/workspace", icon: LayoutDashboard },
  { label: "My Learning", href: "/workspace/", icon: BookOpen },
  { label: "Profile", href: "/workspace/profile", icon: User },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  //so we can dynamically show which icon user is on
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={`h-full border-r border-border bg-card transition-all duration-300 ${collapsed ? "w-20" : "w-64"
          }`}
      >

        <div className="flex items-center justify-center p-4 border-b border-border">
          <Image
            src="/logo.svg"
            alt="AI Learn Logo"
            width={collapsed ? 32 : 120}
            height={32}
            className="transition-all duration-300"
            priority
          />
        </div>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!collapsed && (
            <span className="text-lg font-semibold tracking-tight">
              AI Learn
            </span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-md hover:bg-muted transition"
          >
            {collapsed ? <Menu size={18} /> : <X size={18} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition
                  ${active
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                  }`}
              >
                <Icon size={18} />
                {!collapsed && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 w-full p-3 border-t border-border">
          <div className="text-xs text-muted-foreground">
            {!collapsed && "AI Learning Platform v1.0"}
          </div>
        </div>
      </aside>


    </div>
  );
}