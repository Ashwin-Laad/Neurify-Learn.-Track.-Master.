import { UserProfile } from "@clerk/nextjs";
import React from "react";

function Profile() {
  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10 flex flex-col items-center">

      {/* Header */}
      <div className="w-full max-w-5xl mb-8">
        <h1 className="text-3xl font-bold tracking-wide">
          👤 Manage User Profile
        </h1>
        <p className="text-gray-400 mt-1">
          Update your account settings, personal info, and security preferences.
        </p>
      </div>

      {/* Profile Card Container */}
      <div className="w-full max-w-5xl bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-4 md:p-8">

        {/* Clerk Profile Component */}
        <div className="rounded-xl overflow-hidden">
          <UserProfile
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "bg-gray-900 shadow-none",
              },
            }}
          />
        </div>

      </div>
    </div>
  );
}

export default Profile;