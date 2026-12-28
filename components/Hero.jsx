
"use client";

import React, { useRef, useMemo, Suspense } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  MeshDistortMaterial,
  Sphere,
  Stars,
  Sparkles as ThreeSparkles,
} from "@react-three/drei";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  Code2,
  ShieldCheck,
  Database,
  GraduationCap,
  BriefcaseBusiness,
  CheckCircle2,
  Terminal,
  Cpu,
  Globe2,
  Layers3,
  Zap,
  ChevronRight,
  Rocket,
  Orbit,
} from "lucide-react";

/* =========================================
   TECHNOLOGY DATA
========================================= */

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
    detail: "Explore intelligent technologies",
    icon: BrainCircuit,
    position: "top-[5%] -left-[2%] lg:-left-[8%]",
    color: "text-cyan-400",
    delay: 0.2,
  },
  {
    label: "PRACTICAL LEARNING",
    title: "Real World Projects",
    detail: "Build skills through practice",
    icon: Terminal,
    position: "top-[27%] -right-[2%] lg:-right-[8%]",
    color: "text-blue-400",
    delay: 0.4,
  },
  {
    label: "ACADEMIC EXCELLENCE",
    title: "BCA & MCA Support",
    detail: "Concepts, coding & preparation",
    icon: GraduationCap,
    position: "bottom-[23%] -left-[2%] lg:-left-[8%]",
    color: "text-violet-400",
    delay: 0.6,
  },
  {
    label: "CAREER DEVELOPMENT",
    title: "Career Readiness",
    detail: "Portfolio, interviews & skills",
    icon: BriefcaseBusiness,
    position: "bottom-[5%] -right-[2%] lg:-right-[8%]",
    color: "text-emerald-400",
    delay: 0.8,
  },
];

const particles = Array.from({ length: 35 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 17) % 100}%`,
  delay: (i % 8) * 0.3,
  duration: 3 + (i % 4),
}));

/* =========================================
   3D TECHNOLOGY OBJECT
========================================= */

function TechnologySphere() {
  const sphereRef = useRef();

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.16;
      sphereRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }
  });

  return (
    <group ref={sphereRef}>
      {/* Main 3D sphere */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.7}>
        <Sphere args={[1.35, 96, 96]}>
          <MeshDistortMaterial
            color="#2563eb"
            emissive="#083baf"
            emissiveIntensity={0.45}
            roughness={0.12}
            metalness={0.85}
            distort={0.28}
            speed={1.7}
          />
        </Sphere>
      </Float>

      {/* Outer wire sphere */}
      <mesh>
        <sphereGeometry args={[1.55, 32, 32]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>

      {/* Inner glowing core */}
      <mesh scale={0.55}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#67e8f9"
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Orbital ring */}
      <mesh rotation={[Math.PI / 2.5, 0.3, 0.2]}>
        <torusGeometry args={[1.95, 0.009, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
      </mesh>

      <mesh rotation={[0.8, 0.3, 1]}>
        <torusGeometry args={[2.1, 0.006, 16, 120]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.55} />
      </mesh>

      {/* Orbiting particles */}
      <ThreeSparkles
        count={100}
        scale={5}
        size={2.5}
        speed={0.4}
        opacity={0.7}
        color="#67e8f9"
      />
    </group>
  );
}

/* =========================================
   3D CANVAS
========================================= */

function TechnologyScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={1.5} />

      <pointLight
        position={[4, 3, 4]}
        intensity={2}
        color="#60a5fa"
      />

      <pointLight
        position={[-4, -3, 2]}
        intensity={2}
        color="#8b5cf6"
      />

      <Suspense fallback={null}>
        <Stars
          radius={60}
          depth={40}
          count={1200}
          factor={3}
          fade
          speed={0.5}
        />

        <TechnologySphere />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}

/* =========================================
   FLOATING GLASS CARD
========================================= */

function FloatingCard({ card, reduceMotion }) {
  const Icon = card.icon;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
      animate={
        reduceMotion
          ? { opacity: 1, scale: 1 }
          : {
              opacity: 1,
              scale: 1,
              y: [0, -9, 0],
            }
      }
      transition={{
        opacity: { duration: 0.7, delay: card.delay },
        scale: { duration: 0.7, delay: card.delay },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: card.delay,
        },
      }}
      className={`absolute z-30 hidden min-w-[190px] rounded-2xl border border-white/15 bg-[#101b30]/80 p-3 shadow-[0_15px_50px_rgba(0,0,0,.4)] backdrop-blur-2xl sm:block ${card.position}`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] ${card.color}`}
        >
          <Icon size={22} />
        </div>

        <div>
          <p className="text-[8px] font-bold tracking-[1.5px] text-slate-500">
            {card.label}
          </p>

          <p className="mt-1 text-xs font-extrabold text-white">
            {card.title}
          </p>

          <p className="mt-1 text-[9px] text-slate-400">
            {card.detail}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* =========================================
   MAIN HERO COMPONENT
========================================= */

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const visualRef = useRef(null);

  const handleMouseMove = (e) => {
    if (reduceMotion || !visualRef.current) return;

    const rect = visualRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    visualRef.current.style.setProperty("--mouse-x", `${x * 12}deg`);
    visualRef.current.style.setProperty("--mouse-y", `${y * -12}deg`);
  };

  const resetMouse = () => {
    if (!visualRef.current) return;

    visualRef.current.style.setProperty("--mouse-x", "0deg");
    visualRef.current.style.setProperty("--mouse-y", "0deg");
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#050916] text-white"
    >
      {/* =================================
          BACKGROUND EFFECTS
      ================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.25) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
            maskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 85%)",
          }}
        />

        {/* Blue ambient light */}
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 60, 0],
                  y: [0, 35, 0],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[150px]"
        />

        {/* Cyan ambient light */}
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -50, 0],
                  y: [0, -40, 0],
                }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-cyan-500/15 blur-[150px]"
        />

        {/* Violet light */}
        <div className="absolute left-[45%] top-[25%] h-80 w-80 rounded-full bg-violet-600/10 blur-[130px]" />

        {/* Particles */}
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.15, 0.9, 0.15],
                    y: [0, -25, 0],
                  }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-1 w-1 rounded-full bg-cyan-300"
            style={{
              left: particle.left,
              top: particle.top,
            }}
          />
        ))}
      </div>

      {/* =================================
          MAIN CONTAINER
      ================================= */}

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-8 lg:pb-24 lg:pt-40">

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">

          {/* =================================
              LEFT CONTENT
          ================================= */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >

            {/* Badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-400/[0.08] px-4 py-2 backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-cyan-400" />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-cyan-200 sm:text-xs">
                Sikar's Technology Learning Hub
              </span>

              <Sparkles size={14} className="text-cyan-300" />
            </div>

            {/* SEO H1 */}
            <h1
              id="hero-heading"
              className="max-w-3xl text-[43px] font-black leading-[1.08] tracking-[-2px] sm:text-6xl lg:text-[68px]"
            >
              Best IT & Computer
              <br />

              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Training Institute
              </span>

              <br />

              <span className="text-white">in Sikar.</span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Build your future with{" "}
              <strong className="text-white">
                Artificial Intelligence, Full Stack Development, Cyber Security
              </strong>
              , Data Analytics and professional IT courses. Get practical
              technology education and BCA & MCA academic support at Success
              Point Sikar.
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="https://drive.google.com/file/d/16G1TH2rEeILnDeXSTXKKqRzgKZyLDIYI/view"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-[0_10px_40px_rgba(37,99,235,.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(37,99,235,.5)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative">Download Brochure</span>

                <ArrowRight
                  size={18}
                  className="relative transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-7 py-4 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10"
              >
                Free Career Guidance
                <ChevronRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

            {/* Trust Points */}
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4">
              {[
                "Practical Learning",
                "Real-World Projects",
                "Career Guidance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-400"
                >
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>

          </motion.div>

          {/* =================================
              RIGHT 3D VISUAL
          ================================= */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mx-auto flex min-h-[520px] w-full max-w-[570px] items-center justify-center sm:min-h-[610px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetMouse}
          >

            {/* Outer glow */}
            <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[100px] sm:h-[480px] sm:w-[480px]" />

            {/* Orbital rings */}
            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[320px] w-[320px] rounded-full border border-dashed border-cyan-400/30 sm:h-[470px] sm:w-[470px]"
            >
              <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_25px_#22d3ee]" />
            </motion.div>

            <motion.div
              animate={reduceMotion ? {} : { rotate: -360 }}
              transition={{
                duration: 55,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[270px] w-[270px] rounded-full border border-violet-400/25 sm:h-[390px] sm:w-[390px]"
            />

            {/* 3D Sphere */}
            <div
              ref={visualRef}
              className="relative z-10 h-[370px] w-full max-w-[480px] transition-transform duration-300 ease-out"
              style={{
                perspective: "1000px",
                transform:
                  "rotateX(var(--mouse-y, 0deg)) rotateY(var(--mouse-x, 0deg))",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="absolute inset-0">
                <TechnologyScene />
              </div>

              {/* Brand glass overlay */}
              <motion.div
                animate={reduceMotion ? {} : { y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-1/2 top-1/2 z-20 w-[245px] -translate-x-1/2 -translate-y-1/2 rounded-[30px] border border-white/20 bg-[#101b30]/70 p-6 text-center shadow-[0_25px_80px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:w-[280px] sm:p-7"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/20 bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-500 shadow-[0_0_40px_rgba(59,130,246,.35)]">
                  <Code2 size={35} />
                </div>

                <p className="mt-5 text-[9px] font-extrabold uppercase tracking-[3px] text-cyan-300">
                  Your Technology Partner
                </p>

                <h2 className="mt-3 text-2xl font-black tracking-tight text-white">
                  SUCCESS POINT
                </h2>

                <p className="mt-1 text-xs font-bold tracking-[6px] text-blue-300">
                  SIKAR
                </p>

                <p className="mx-auto mt-4 max-w-[220px] text-[10px] leading-5 text-slate-300">
                  Education, Innovation & Technology Skills for the Next Generation.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {["ARTIFICIAL AI", "CODING", "CYBER SECURITY", "DEVELOPMENT"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.07] px-2 py-2 text-[8px] font-bold tracking-wider text-cyan-200"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <div className="mt-5 flex items-center justify-center gap-2 border-t border-white/10 pt-4 text-[9px] font-bold tracking-[2px] text-emerald-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  LEARN · BUILD · GROW
                </div>
              </motion.div>
            </div>

            {/* Floating Cards */}
            {floatingCards.map((card) => (
              <FloatingCard
                key={card.title}
                card={card}
                reduceMotion={reduceMotion}
              />
            ))}

            {/* Small floating tech icons */}
            {technologies.map((tech, index) => {
              const Icon = tech.icon;

              const positions = [
                "left-[13%] top-[8%]",
                "right-[12%] top-[16%]",
                "right-[12%] bottom-[12%]",
                "left-[12%] bottom-[10%]",
              ];

              return (
                <motion.div
                  key={tech.name}
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          y: [0, -12, 0],
                          rotate: [0, 8, 0],
                        }
                  }
                  transition={{
                    duration: 4 + index,
                    delay: index * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute z-20 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] shadow-xl backdrop-blur-xl sm:flex ${positions[index]}`}
                >
                  <Icon size={22} className="text-cyan-300" />
                </motion.div>
              );
            })}

          </motion.div>

        </div>

        {/* =================================
            TECHNOLOGY STRIP
        ================================= */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-14 border-t border-white/10 pt-8 lg:mt-20"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-between">

            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-slate-500">
              Explore Our Technologies
            </p>

            {[
              { name: "Artificial Intelligence", icon: BrainCircuit },
              { name: "Cyber Security", icon: ShieldCheck },
              { name: "Full Stack Development", icon: Layers3 },
              { name: "Data Analytics", icon: Database },
              { name: "Professional IT", icon: Cpu },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-cyan-300"
                >
                  <Icon size={17} />
                  {item.name}
                </div>
              );
            })}

          </div>
        </motion.div>

      </div>
    </section>
  );
}
