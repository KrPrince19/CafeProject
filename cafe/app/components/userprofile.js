"use client";

import { useUser ,UserButton} from "@clerk/nextjs";

export default function ProfilePage() {
  const { user, isSignedIn } = useUser();

  if (!isSignedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#f9e7dc]">
        <p className="text-xl text-[#b67b50] font-bold">
          You need to sign in to view your profile.
        </p>
      </div>
    );
  }

  return (
    <section className="py-10 px-6 bg-[#f9e7dc]  min-h-screen">
      <h1 className="text-4xl font-extrabold text-[#b67b50] mb-2">
        Your Profile 🧑‍💻
      </h1>

      {/* Profile Card */}
      <div className="max-w-md  bg-white rounded-xl shadow-2xl p-1 flex flex-col items-center gap-6">
        {/* Avatar */}
        <UserButton></UserButton>
       

        {/* User Info */}
        <h2 className="text-2xl font-bold text-[#b67b50]">
          {user.fullName || "No Name"}
        </h2>
       
      </div>
    </section>
  );
}
