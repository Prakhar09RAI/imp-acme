"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ThreeBackground from "@/components/ThreeBackground";
import OpeningExperience from "@/components/OpeningExperience";
import SmoothScroll from "@/components/SmoothScroll";
import MemoryTimeline from "@/components/MemoryTimeline";
import MemoryWall from "@/components/MemoryWall";
import ScratchCard from "@/components/ScratchCard";
import Countdown from "@/components/Countdown";
import Legends from "@/components/Legends";
import Letter from "@/components/Letter";
import Venue from "@/components/Venue";
import FinalSection from "@/components/FinalSection";

export default function Home() {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#0B1220] text-slate-100 overflow-x-hidden select-none flex flex-col items-center justify-start">
      {/* Dynamic Star/Particle Background */}
      <ThreeBackground />

      <AnimatePresence>
        {!isStarted ? (
          <OpeningExperience onStart={() => setIsStarted(true)} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative z-10 w-full pt-20 flex flex-col items-center justify-start"
          >
            {/* Sticky Header with logos on corners */}
            <header className="fixed top-0 left-0 w-full z-40 border-b border-slate-500/10 bg-[#0B1220]/80 backdrop-blur-md py-3 px-6 md:px-12 flex justify-between items-center h-16">
              {/* Left Corner: Galgotias University Logo & Title */}
              <div className="flex items-center gap-2">
                <div className="relative w-14 h-8 border border-slate-500/10 overflow-hidden bg-white/5 rounded px-1 flex items-center justify-center">
                  <Image
                    src="/images/galgotias-logo.png"
                    alt="Galgotias University Logo"
                    fill
                    sizes="60px"
                    className="object-contain max-h-[26px]"
                  />
                </div>
                <span className="text-[9px] md:text-xs font-mono font-bold tracking-widest text-slate-300">
                  GALGOTIAS UNIVERSITY
                </span>
              </div>

              {/* Right Corner: ACME Logo & Title */}
              <div className="flex items-center gap-2">
                <span className="text-[9px] md:text-xs font-mono font-bold tracking-widest text-[#38BDF8]">
                  ACME SOCIETY
                </span>
                <div className="relative w-9 h-9 rounded-full border border-slate-500/20 overflow-hidden bg-slate-950 flex items-center justify-center">
                  <Image
                    src="/acme-logo.jpg"
                    alt="ACME Logo"
                    fill
                    sizes="36px"
                    className="object-contain"
                  />
                </div>
              </div>
            </header>

            <SmoothScroll>
              {/* Header / Intro Section */}
              <section className="min-h-screen flex flex-col justify-center items-center px-6 py-20 text-center relative w-full">
                {/* Subtle radial glow under header */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#7C3AED]/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl w-full px-6 md:px-12 relative z-10 flex flex-col items-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 1 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-widest text-[#38BDF8] uppercase font-sans select-none"
                  >
                    ACME Society
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 0.8, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-xs md:text-sm lg:text-base font-semibold tracking-[0.2em] text-slate-300 uppercase mt-6 max-w-3xl leading-relaxed"
                  >
                    Department of Electrical, Electronics and Communication Engineering
                  </motion.p>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="w-20 h-[2px] bg-gradient-to-r from-[#4F46E5] to-[#38BDF8] my-8"
                  />
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 0.8, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="text-base md:text-2xl font-light text-slate-300 max-w-2xl leading-relaxed font-sans mb-8"
                  >
                    Celebrating the journey, memories and legacy of our seniors.
                  </motion.p>
                  
                  {/* ACME Introduction */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 0.8, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="max-w-4xl border-t border-slate-500/10 pt-8 mt-4 text-center"
                  >
                    <p className="text-sm md:text-base text-slate-400 leading-relaxed font-sans font-light">
                      On 5th September, a grand event was organized by the Department of Electrical, Electronics and Communication Engineering to celebrate the dual occasion of Teacher&apos;s Day and the inauguration of the much-anticipated Cultural & Technical Society, ACME. This marked the beginning of a journey dedicated to innovation, creativity, teamwork, and technical excellence, creating unforgettable memories for every member of the ACME family.
                    </p>
                  </motion.div>
                </div>

                {/* Ambient scroll down mouse pointer icon */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5, y: [0, 8, 0] }}
                  transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
                  className="absolute bottom-10 flex flex-col items-center gap-2"
                >
                  <div className="w-5 h-9 rounded-full border-2 border-slate-500 flex justify-center p-1.5">
                    <div className="w-1 h-2 rounded-full bg-[#38BDF8]" />
                  </div>
                  <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">
                    Scroll down
                  </span>
                </motion.div>
              </section>

              {/* Cinematic Scrolling Timeline (Our Story) */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 relative w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#38BDF8] font-bold">
                    The Chronicle
                  </span>
                  <h2 className="text-3xl md:text-5xl font-light text-slate-100 font-serif mt-4">
                    Our Story
                  </h2>
                  <p className="text-xs md:text-sm text-slate-400 mt-3 max-w-md mx-auto">
                    A visual journey scrolling through the moments, celebrations, and hard work that built ACME.
                  </p>
                </div>
                <MemoryTimeline />
              </section>

              {/* Memory Wall (Interactive Gallery) */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 bg-slate-950/20 w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#7C3AED] font-bold">
                    The Gallery
                  </span>
                  <h2 className="text-3xl md:text-5xl font-light text-slate-100 font-serif mt-4">
                    Memory Wall
                  </h2>
                  <p className="text-xs md:text-sm text-slate-400 mt-3 max-w-md mx-auto">
                    Interactive collections of smiles, lessons, behind-the-scenes madness, and collaborations.
                  </p>
                </div>
                <MemoryWall />
              </section>

              {/* Event Details (Scratch Cards) */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 relative w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#38BDF8] font-bold">
                    The Ceremony
                  </span>
                  <h2 className="text-3xl md:text-5xl font-light text-slate-100 font-serif mt-4">
                    Event Details
                  </h2>
                  <p className="text-xs md:text-sm text-slate-400 mt-3 max-w-md mx-auto">
                    Swipe or scratch the cards below with your mouse or finger to reveal the details.
                  </p>
                </div>
                <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <ScratchCard
                    title="SCRATCH FOR DATE"
                    revealedText="26, 2026"
                    subText="Save the Date"
                  />
                  <ScratchCard
                    title="SCRATCH FOR TIME"
                    revealedText="11:00 AM"
                    subText="Reporting Time"
                  />
                  <ScratchCard
                    title="SCRATCH FOR VENUE"
                    revealedText="Swami Vivekanand Auditorium"
                    subText="Galgotias University"
                  />
                </div>
              </section>

              {/* Countdown */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 bg-slate-950/20 w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-12">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#7C3AED] font-bold">
                    Awaiting the moment
                  </span>
                  <h2 className="text-3xl md:text-5xl font-light text-slate-100 font-serif mt-4">
                    Countdown to Farewell
                  </h2>
                </div>
                <Countdown />
              </section>

              {/* Our Legends */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 relative w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#38BDF8] font-bold">
                    Class of 2026
                  </span>
                  <h2 className="text-3xl md:text-5xl font-light text-slate-100 font-serif mt-4">
                    Our Legends
                  </h2>
                  <p className="text-xs md:text-sm text-slate-400 mt-3 max-w-md mx-auto">
                    An honor roll for our incredible seniors.
                  </p>
                </div>
                <Legends />
              </section>

              {/* Letter From Juniors */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 bg-slate-950/20 w-full">
                <Letter />
              </section>

              {/* Venue & Map */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 relative w-full">
                <Venue />
              </section>

              {/* Final Group Image Section below the Map (4th photo) */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 bg-slate-950/10 relative w-full flex flex-col items-center justify-center text-center">
                <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#38BDF8] font-bold mb-4">
                    The ACME Clan
                  </span>
                  <h2 className="text-3xl md:text-5xl font-light text-slate-100 font-serif mb-12">
                    Memories
                  </h2>
                  <div className="w-full max-w-5xl aspect-[16/10] rounded-3xl overflow-hidden border border-slate-500/10 bg-slate-950/40 shadow-2xl relative p-2">
                    <div className="relative w-full h-full rounded-2xl overflow-hidden">
                      <Image
                        src="/images/final-group.jpg"
                        alt="ACME Memories"
                        fill
                        sizes="(max-width: 1024px) 100vw, 1200px"
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        priority
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Final Collage, Slogan & Confetti */}
              <section className="py-20 md:py-32 border-t border-slate-500/5 bg-slate-950/40 relative w-full">
                <FinalSection />
              </section>

              {/* Footer */}
              <footer className="w-full py-8 border-t border-slate-500/10 text-center text-[10px] tracking-wider text-slate-500 font-mono">
                &copy; {new Date().getFullYear()} ACME Society &bull; Department of EECE &bull; Galgotias University
              </footer>
            </SmoothScroll>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
