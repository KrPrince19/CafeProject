"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import FilterMenu from "./components/FilterMenu";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning ☀️");
    else if (hour < 16) setGreeting("Good Afternoon 🌤️");
    else setGreeting("Good Evening 🌙");
  }, []);

  return (
    <>
      <Navbar />
      <section
        id="home"
        className="flex flex-col items-center justify-center text-center py-24 bg-gradient-to-b from-[#f9e7dc] to-[#fffaf6]"
      >
        <h2 className="text-3xl font-semibold">{greeting}</h2>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl">
          Welcome to <span className="text-[#b67b50] font-bold">Khushi Café</span> — 
          where every sip tells a story ☕💞
        </p>
      </section>

      <FilterMenu />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
