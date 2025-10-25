"use client";

import { UserButton, useUser, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";

export default function ProfilePage() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center px-6">
      <SignedIn>
        <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
          <h1 className="text-3xl font-bold text-[#b67b50] mb-4">☕ Profile</h1>
          <UserButton afterSignOutUrl="/" />

          <div className="mt-6 text-gray-700 space-y-2">
            <p><span className="font-semibold">Name:</span> {user?.fullName || "No name provided"}</p>
            <p><span className="font-semibold">Email:</span> {user?.primaryEmailAddress?.emailAddress}</p>
            <p><span className="font-semibold">Username:</span> {user?.username || "Not set"}</p>
          </div>

          <button
            onClick={() => window.history.back()}
            className="mt-6 bg-[#b67b50] text-white px-4 py-2 rounded-xl hover:bg-[#a36b44] transition"
          >
            ← Back
          </button>
        </div>
      </SignedIn>

      <SignedOut>
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-700 mb-3">Please sign in to view your profile</h2>
          <SignInButton mode="modal">
            <button className="px-4 py-2 bg-[#b67b50] text-white rounded-xl hover:bg-[#a36b44] transition">
              Sign In
            </button>
          </SignInButton>
        </div>
      </SignedOut>
    </div>
  );
}
