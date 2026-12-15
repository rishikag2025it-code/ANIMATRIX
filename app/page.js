"use client";

import { useState } from "react";

import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CustomCursor from "./components/CustomCursor";
import ThreeDWorld from "./components/ThreeDWorld";
import InteractiveCards from "./components/InteractiveCards";
import ScrollPlayground from "./components/ScrollPlayground";
import Footer from "./components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* LOADING SCREEN */}
      {loading && (
        <LoadingScreen
          onComplete={() => setLoading(false)}
        />
      )}

      {/* CUSTOM CURSOR */}
      <CustomCursor />

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN WEBSITE CONTENT */}
      <main>
        <Hero />

        <ThreeDWorld />

        <InteractiveCards />

          <ScrollPlayground />
      </main>
       <Footer />
    </>
  );
}