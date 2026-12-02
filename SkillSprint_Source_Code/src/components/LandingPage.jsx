import React from "react";

const ENEMIES = [
  {
    code: "01 / ENEMY",
    badge: "URGENT",
    badgeColor: "text-red-400",
    title: "Skill Obsolescence",
    desc: "The repo you spent six months on uses libraries the market is already moving past. You don't need another tutorial — you need a surgeon who tells you exactly which line to delete.",
  },
  {
    code: "02 / ENEMY",
    badge: "DRAINING",
    badgeColor: "text-amber-400",
    title: "Application Fatigue",
    desc: "200 applications. 0 callbacks. Each one feels like screaming into a CSV. You stop tailoring resumes. You start copy-pasting cover letters. Then you stop applying entirely.",
  },
  {
    code: "03 / ENEMY",
    badge: "SILENT",
    badgeColor: "text-zinc-400",
    title: "Mental Burnout",
    desc: '"Bed rotting" between rejection emails. Doomscrolling Twitter for proof someone else made it. Telling yourself you\'ll start tomorrow. SkillSprint knows what tomorrow looks like.',
  },
];

export default function LandingPage({ onEnterApp }) {
  return (
    <div className="min-h-screen bg-[#090b08] text-zinc-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-800/80 bg-[#090b08]/95 px-4 py-3 backdrop-blur md:px-8">
        <div className="flex items-center gap-2 font-mono text-sm">
          <span className="text-[#a3e635]">&gt;_</span>
          <span className="font-bold tracking-tight text-white">SkillSprint</span>
          <span className="text-xs text-zinc-500">2026</span>
        </div>

        <nav className="hidden items-center gap-6 text-xs text-zinc-400 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#manifesto" className="hover:text-white">Manifesto</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </nav>

        <div className="flex items-center gap-3 text-xs">
          <button
            onClick={onEnterApp}
            className="px-2 py-1.5 text-zinc-300 hover:text-white"
          >
            Log in
          </button>
          <button
            onClick={onEnterApp}
            className="rounded bg-[#a3e635] px-3.5 py-1.5 font-semibold text-black transition hover:bg-[#b5f24b]"
          >
            Get Early Access
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main id="manifesto" className="mx-auto max-w-4xl px-4 pb-20 pt-12 text-center md:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#a3e635]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a3e635]" />
          &gt;_ INITIALIZING BATCH 2026
        </div>

        <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl">
          Stop spamming.
          <br />
          Start shipping.
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Not a Notion tracker. Not a spreadsheet. An autonomous AI coach in your
          pocket that fights skill obsolescence, application fatigue, and bed rotting.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onEnterApp}
            className="rounded bg-[#a3e635] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#b5f24b]"
          >
            Boot Agent →
          </button>
          <button
            onClick={onEnterApp}
            className="rounded border border-zinc-800 bg-[#111410] px-4 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            $ cat manifesto.md
          </button>
        </div>

        {/* Stats Row */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-zinc-800/80 py-7 sm:grid-cols-4">
          <div>
            <div className="font-mono text-2xl font-bold text-white">3</div>
            <div className="mt-1 font-mono text-[10px] tracking-widest text-zinc-500">
              DAILY TASKS
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-white">8:00</div>
            <div className="mt-1 font-mono text-[10px] tracking-widest text-zinc-500">
              AM PING
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-[#a3e635]">17k+</div>
            <div className="mt-1 font-mono text-[10px] tracking-widest text-zinc-500">
              BATCH 2026
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-white">0</div>
            <div className="mt-1 font-mono text-[10px] tracking-widest text-zinc-500">
              BED ROT DAYS
            </div>
          </div>
        </div>

        {/* The Three Enemies */}
        <section id="features" className="mt-16 text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-red-400">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            THE THREE ENEMIES
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Placement season has changed.
            <br />
            The advice hasn&apos;t.
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Your seniors graduated into REST APIs and React tutorials. You&apos;re
            graduating into LangGraph, Agentic RAG, and a market that rewrites
            itself every quarter. The old playbook is a trap. SkillSprint names the trap.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {ENEMIES.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-zinc-800 bg-[#111410] p-5"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-zinc-500">{item.code}</span>
                  <span className={item.badgeColor}>{item.badge}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Feature 01 Preview */}
        <section id="faq" className="mt-14 text-left">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#a3e635]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a3e635]" />
            FEATURE 01 / SCANNER
          </div>
          <h3 className="text-2xl font-bold text-white">An LLM agent</h3>
        </section>
      </main>
    </div>
  );
}