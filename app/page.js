"use client";

import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* HERO SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">

        {/* Left */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Learn Faster. Track Progress.  
            <span className="text-indigo-400"> Master Any Skill.</span>
          </h1>

          <p className="text-gray-400 mt-5 text-lg">
            A powerful learning platform that helps you enroll in courses,
            track chapters, mark progress, and stay consistent with your goals.
          </p>

          <p className="text-gray-500 mt-4 text-sm">
            No credit card required • Free to start
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <div className="relative w-full h-[350px] md:h-[420px] rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
              alt="Learning Platform"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose This Platform?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold text-indigo-400">
              📚 Structured Learning
            </h3>
            <p className="text-gray-400 mt-3">
              Courses are broken into chapters and topics so you never feel lost.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold text-indigo-400">
              📊 Progress Tracking
            </h3>
            <p className="text-gray-400 mt-3">
              Mark chapters as complete and track your learning progress in real-time.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold text-indigo-400">
              ⚡ Fast & Simple UI
            </h3>
            <p className="text-gray-400 mt-3">
              Clean interface designed for focus — no distractions, just learning.
            </p>
          </div>

        </div>
      </div>

      {/* CTA SECTION */}
      <div className="max-w-4xl mx-auto text-center py-20 px-6">

        <h2 className="text-3xl font-bold">
          Ready to start your learning journey?
        </h2>

        <p className="text-gray-400 mt-4">
          Join now and start building consistency with structured learning.
        </p>

        <Link
          href="/workspace"
          className="inline-block mt-8 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-semibold transition"
        >
          Start Learning
        </Link>

      </div>

      {/* FOOTER */}
      <div className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">
        Built with ❤️ for focused learners
      </div>

    </div>
  );
}