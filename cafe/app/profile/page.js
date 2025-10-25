"use client";

import {
  UserButton,
  useUser,
  SignedIn,
  SignedOut,
  SignInButton,
} from "@clerk/nextjs";
import { Coffee, Mail, User as UserIcon } from "lucide-react";

export default function ProfilePage() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-100 flex">
      {/* Signed In View */}
      <SignedIn>
        <div className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl p-10 w-full max-w-lg border border-amber-100 transition-all hover:shadow-amber-200/50">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <UserButton afterSignOutUrl="/" />
            </div>
            <h1 className="text-3xl font-extrabold text-[#b67b50] mt-6">
              {user?.fullName || "Guest User"}
            </h1>
            <p className="text-gray-500 mt-1">
              {user?.username ? `@${user.username}` : "Café Member"}
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-amber-100 mb-8"></div>

          {/* Details Section */}
          <div className="space-y-4 text-gray-700">
            <div className="flex items-center gap-3">
              <Mail className="text-[#b67b50]" />
              <span>
                {user?.primaryEmailAddress?.emailAddress || "No email provided"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <UserIcon className="text-[#b67b50]" />
              <span>
                {user?.fullName || "Name not available"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Coffee className="text-[#b67b50]" />
              <span>Member since {new Date(user?.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => window.history.back()}
              className="bg-[#b67b50] text-white px-6 py-2 rounded-2xl font-medium hover:bg-[#9e6c42] transition-transform transform hover:scale-105"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </SignedIn>

      {/* Signed Out View */}
      <SignedOut>
        <div className="bg-white shadow-lg rounded-3xl p-10 w-full max-w-md text-center border border-amber-100">
          <h2 className="text-3xl font-bold text-[#b67b50] mb-4">
            Welcome to ☕ Khushi Café
          </h2>
          <p className="text-gray-600 mb-6">
            Please sign in to access your personalized café experience.
          </p>
          <SignInButton mode="modal">
            <button className="bg-[#b67b50] text-white px-6 py-2 rounded-2xl font-medium hover:bg-[#9e6c42] transition-transform transform hover:scale-105">
              Sign In
            </button>
          </SignInButton>
        </div>
      </SignedOut>
    </div>
  );
}
