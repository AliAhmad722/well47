"use client";

import { useEffect, useRef, useState } from "react";

// Typewriter effect
function useTypewriter(words: string[], speed = 120, pause = 1500) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: any;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length + 1)),
        speed
      );
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length - 1)),
        speed / 2
      );
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function HorrorPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const typewriter = useTypewriter([
    "👁 Welcome to the Dark Side...",
    "💀 Beware... They are Watching...",
    "☠️ You can't escape the Horror...",
  ]);

  // Horizontal scroll with wheel
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function onWheel(e: WheelEvent) {
      if (Math.abs(e.deltaY) > 0) {
        el.scrollBy({ left: e.deltaY, behavior: "smooth" });
        e.preventDefault();
      }
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const sections = [
    {
      title: "👻 Haunted Beginning",
      desc: "A chilling entry into the cursed world.",
      color: "from-black via-red-900 to-black",
    },
    {
      title: "🩸 Bloody Path",
      desc: "Whispers in the dark, dripping shadows everywhere.",
      color: "from-red-950 via-black to-red-900",
    },
    {
      title: "💀 Fear Awakens",
      desc: "The air is heavy, screams echo in the silence.",
      color: "from-black via-gray-900 to-black",
    },
    {
      title: "☠️ Eternal Darkness",
      desc: "You have reached the point of no return...",
      color: "from-red-800 via-black to-gray-950",
    },
  ];

  return (
    <main className="h-screen w-full overflow-hidden bg-black text-white font-mono">
      <div
        ref={containerRef}
        className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
      >
        {sections.map((s, i) => (
          <section
            key={i}
            className={`snap-start min-w-[100vw] h-full flex items-center justify-center relative bg-gradient-to-br ${s.color}`}
          >
            {/* Fog / Mist effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1%,transparent_80%)] animate-pulse"></div>

            {/* Creepy glowing orbs */}
            <div className="absolute w-72 h-72 bg-red-900/30 rounded-full blur-3xl top-10 left-10 animate-ping"></div>
            <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl bottom-20 right-20 animate-pulse"></div>

            <div className="relative text-center max-w-2xl px-6">
              {i === 0 ? (
                <h1 className="text-4xl md:text-6xl font-extrabold text-red-500 glitch">
                  {typewriter}
                  <span className="animate-pulse">|</span>
                </h1>
              ) : (
                <h1 className="text-4xl md:text-6xl font-extrabold text-red-600 dripping-text">
                  {s.title}
                </h1>
              )}
              <p className="mt-6 text-lg text-red-200/80">{s.desc}</p>
            </div>
          </section>
        ))}
      </div>

      {/* Custom horror styles */}
      <style>{`
        .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }

        /* Glitch horror effect */
        .glitch {
          position: relative;
          color: #f00;
          animation: glitch 1s infinite;
        }
        @keyframes glitch {
          0% { text-shadow: 2px 2px #000, -2px -2px #f00; }
          20% { text-shadow: -2px -2px #000, 2px 2px #f00; }
          40% { text-shadow: 2px -2px #000, -2px 2px #f00; }
          60% { text-shadow: -2px 2px #000, 2px -2px #f00; }
          100% { text-shadow: 2px 2px #000, -2px -2px #f00; }
        }

        /* Dripping blood effect */
        .dripping-text {
          position: relative;
        }
        .dripping-text::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          width: 4px;
          height: 14px;
          background: #f00;
          border-radius: 2px;
          animation: drip 2s infinite;
        }
        @keyframes drip {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(15px); opacity: 0; }
        }
      `}</style>
    </main>
  );
}
