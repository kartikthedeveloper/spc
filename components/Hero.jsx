
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  Code2,
  ShieldCheck,
  Database,
  GraduationCap,
  BriefcaseBusiness,
  Laptop,
  Trophy,
  BookOpen,
  Zap,
  CheckCircle2,
  Terminal,
  Cpu,
  ChevronRight,
} from "lucide-react";

const journey = [
  {
    age: "AGE 06–09",
    title: "Explore",
    subtitle: "Logic & Creativity",
    icon: BrainCircuit,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    age: "AGE 10–13",
    title: "Create",
    subtitle: "Coding & Projects",
    icon: Code2,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    age: "AGE 14–18",
    title: "Develop",
    subtitle: "AI & Technology",
    icon: Cpu,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    age: "COLLEGE",
    title: "Specialize",
    subtitle: "Professional IT Skills",
    icon: GraduationCap,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    age: "CAREER",
    title: "Launch",
    subtitle: "Career Readiness",
    icon: BriefcaseBusiness,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

const technologies = [
  { name: "Artificial Intelligence", icon: BrainCircuit },
  { name: "Cyber Security", icon: ShieldCheck },
  { name: "Full Stack Development", icon: Code2 },
  { name: "Data Analytics", icon: Database },
];

const floatingCards = [
  {
    label: "NEXT GENERATION",
    title: "AI & Machine Learning",
    detail: "Learn intelligent technologies",
    icon: BrainCircuit,
    position: "top-5 -left-5 lg:-left-12",
    delay: 0.2,
    color: "text-violet-600",
  },
  {
    label: "PRACTICAL LEARNING",
    title: "Real-World Projects",
    detail: "Build skills through practice",
    icon: Terminal,
    position: "top-32 -right-2 lg:-right-10",
    delay: 0.5,
    color: "text-blue-600",
  },
  {
    label: "ACADEMIC EXCELLENCE",
    title: "BCA Student Support",
    detail: "Concepts, coding & exam preparation",
    icon: GraduationCap,
    position: "bottom-24 -left-4 lg:-left-10",
    delay: 0.8,
    color: "text-indigo-600",
  },
  {
    label: "CAREER PREPARATION",
    title: "Skills to Opportunities",
    detail: "Portfolio, interviews & projects",
    icon: BriefcaseBusiness,
    position: "bottom-3 right-0 lg:-right-5",
    delay: 1.1,
    color: "text-emerald-600",
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f8fbff]">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b80b_1px,transparent_1px),linear-gradient(to_bottom,#94a3b80b_1px,transparent_1px)] bg-[size:44px_44px]" />

        <motion.div
          animate={{
            x: [0, 45, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-400/20 blur-[130px]"
        />

        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-20 h-[550px] w-[550px] rounded-full bg-cyan-300/20 blur-[140px]"
        />

        <div className="absolute right-[30%] top-[20%] h-72 w-72 rounded-full bg-violet-300/10 blur-[100px]" />

      </div>

      {/* MAIN CONTAINER */}
      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">

        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* BRAND BADGE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-3 py-2 text-[10px] font-bold tracking-[1.5px] text-blue-700 shadow-sm backdrop-blur-xl sm:text-xs"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <Sparkles size={14} />
              </span>

              SUCCESS POINT SIKAR

              <span className="h-1 w-1 rounded-full bg-blue-400" />

              CAREER & TECHNOLOGY EDUCATION

              <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] tracking-wide text-emerald-700">
                IN SIKAR
              </span>
            </motion.div>

            {/* MAIN HEADING */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-8"
            >

              <p className="mb-3 text-sm font-extrabold uppercase tracking-[3px] text-blue-600">
                Think Technology. Build Your Future.
              </p>

              <h1 className="max-w-3xl text-[42px] font-black leading-[1.08] tracking-[-2px] text-slate-950 sm:text-6xl lg:text-[68px]">

                Sikar&apos;s Next
                <br />

                <span className="relative inline-block bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Technology
                </span>

                <br />

                <span className="text-slate-900">
                  Starts Here.
                </span>

              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                From <strong className="text-slate-900">BCA & MCA Academic Support</strong> to
                {" "}
                <strong className="text-slate-900">
                  AI, Cyber Security, Full Stack Development
                </strong>
                {" "}and professional IT training — discover practical technology education right here in Sikar.
              </p>

            </motion.div>

            {/* BCA HIGHLIGHT */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-7 max-w-xl overflow-hidden rounded-2xl border border-indigo-100 bg-white/90 shadow-[0_10px_40px_rgba(79,70,229,0.07)] backdrop-blur-xl"
            >



              <div className="h-1 w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400" />

            </motion.div>

            {/* CTA BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-9 flex flex-wrap gap-3"
            >

              <Link
                href="https://drive.google.com/file/d/16G1TH2rEeILnDeXSTXKKqRzgKZyLDIYI/view"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-600/30"
              >
                Download Brochure
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-700"
              >
                Free Career Guidance
                <ChevronRight size={18} />
              </Link>

            </motion.div>

            {/* TRUST POINTS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-slate-600"
            >

              {[
                "Practical Learning",
                "Industry-Relevant Skills",
                "Project-Based Training",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  {item}
                </div>
              ))}

            </motion.div>

          </div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative mx-auto flex w-full max-w-[540px] items-center justify-center py-10 sm:py-12 lg:min-h-[570px] lg:py-0"
          >

            {/* BACKGROUND GLOW */}
            <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/20 blur-[90px] sm:h-[430px] sm:w-[430px]" />

            {/* ROTATING OUTER RING */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-blue-300/70 sm:h-[390px] sm:w-[390px]"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[340px] w-[340px] rounded-full border border-indigo-200/60 sm:h-[450px] sm:w-[450px]"
            />

            {/* MAIN CENTRAL CARD */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex min-h-[350px] w-[88%] max-w-[380px] flex-col items-center justify-center overflow-hidden rounded-[34px] border border-white/80 bg-white/80 p-7 text-center shadow-[0_30px_100px_rgba(37,99,235,0.16)] backdrop-blur-2xl sm:min-h-[390px]"
            >

              {/* CARD DECORATION */}
              <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-400/15 blur-3xl" />

              <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-violet-400/15 blur-3xl" />

              {/* LOGO ICON */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-700 via-indigo-600 to-cyan-500 text-white shadow-2xl shadow-blue-500/30">

                <Code2 size={48} strokeWidth={1.7} />

                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                  className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-emerald-500 text-white"
                >
                  <Sparkles size={15} />
                </motion.div>

              </div>

              <p className="relative mt-7 text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
                Your Technology Partner
              </p>

              <h2 className="relative mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                SUCCESS POINT
              </h2>

              <h3 className="relative mt-1 text-xl font-extrabold tracking-[5px] text-blue-700">
                SIKAR
              </h3>

              <p className="relative mt-4 max-w-[260px] text-sm leading-6 text-slate-600">
                Education, Innovation & Technology Skills for the Next Generation.
              </p>

              {/* CENTER BADGES */}
              <div className="relative mt-7 flex flex-wrap justify-center gap-2">

                {["AI", "CODING", "CYBER", "DEVELOPMENT"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-blue-100 bg-blue-50/80 px-3 py-2 text-[10px] font-extrabold tracking-wider text-blue-700"
                  >
                    {tag}
                  </span>
                ))}

              </div>

              <div className="relative mt-6 flex items-center gap-2 text-xs font-bold text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                LEARN · BUILD · GROW
              </div>

            </motion.div>

            {/* FLOATING CARDS */}
            {floatingCards.map((card) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -7, 0],
                  }}
                  transition={{
                    opacity: { delay: card.delay, duration: 0.5 },
                    scale: { delay: card.delay, duration: 0.5 },
                    y: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: card.delay,
                    },
                  }}
                  className={`absolute z-20 hidden min-w-[185px] rounded-2xl border border-white/90 bg-white/90 p-3 shadow-[0_12px_40px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:block ${card.position}`}
                >

                  <div className="flex items-center gap-3">

                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 ${card.color}`}>
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-[8px] font-extrabold tracking-wider text-slate-400">
                        {card.label}
                      </p>

                      <p className="mt-1 text-xs font-extrabold text-slate-900">
                        {card.title}
                      </p>

                      <p className="mt-1 text-[9px] text-slate-500">
                        {card.detail}
                      </p>
                    </div>

                  </div>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

    
      </div>

    </section>
  );
}
