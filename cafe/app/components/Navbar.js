"use client";

import { useState } from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import { User } from "lucide-react";
import NextLink from "next/link"; // ✅ Use Next.js Link

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("home");

  const navItems = ["Home", "Menu", "About", "Services", "Contact"];

  const handleClick = (itemKey) => {
    setSelected(itemKey);
    setOpen(false);
  };

  return (
    <header className="fixed w-full bg-white shadow-md z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-[#b67b50]">☕ Khushi Café</h1>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-700 focus:outline-none"
        >
          {open ? "✖" : "☰"}
        </button>

        {/* Navigation Links */}
        <nav
          className={`flex flex-col md:flex-row absolute md:static bg-white w-full md:w-auto left-0 top-16 md:top-0 
            transition-all duration-300 ease-in-out shadow-lg md:shadow-none
            ${open ? "block border-t border-gray-100" : "hidden md:flex"}
          `}
        >
          {navItems.map((item) => {
            const itemKey = item.toLowerCase();
            const isActive = selected === itemKey;

            return (
              <a
                key={itemKey}
                href={`#${itemKey}`}
                onClick={() => handleClick(itemKey)}
                className={`px-6 py-3 mt-3 md:py-0 md:px-4 text-center text-lg md:text-base transition duration-200
                  ${
                    isActive
                      ? "text-[#b67b50] font-extrabold border-b-2 border-[#b67b50] md:border-b-0"
                      : "text-gray-700 hover:text-[#b67b50] font-medium"
                  }`}
              >
                {item}
              </a>
            );
          })}

          {/* Profile / Auth Buttons */}
          <div className="flex items-center justify-center px-6 py-3 md:py-0 md:px-4 gap-2">
            <SignedIn>
              <a href="/profile">
                <User className="w-6 h-6 text-gray-700 hover:text-[#b67b50] cursor-pointer" />
              </a>
            </SignedIn>

            <SignedOut>
              <SignInButton mode="modal">
                <button className="px-3 py-1 border-2 border-amber-100 rounded-2xl">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="px-3 py-1 border-2 border-amber-100 rounded-2xl">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>
          </div>
        </nav>
      </div>
    </header>
  );
}
