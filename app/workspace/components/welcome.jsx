"use client";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function WelcomeBanner() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-6 flex items-center justify-between">
      
      {/* Left content */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles size={18} />
          <span className="text-sm font-medium">Welcome back</span>
        </div>

        <h2 className="text-2xl font-semibold text-foreground">
          Build, learn & master AI faster
        </h2>

        <p className="text-sm text-muted-foreground max-w-xl">
          Continue your learning journey, explore new courses, or try AI tools to boost your productivity.
        </p>
      </div>

      
    </div>
  );
}