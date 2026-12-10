
"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";

export function FirstSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#eef4ee]"
    >
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      >
        <source
          src="/videos/motor_background_2.mp4"
          type="video/mp4"
        />
      </video>

      {/* Light overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[#eef4ee]/10" />

      {/* Overlay behind the introduction */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(238,244,238,0.80) 0%, rgba(238,244,238,0.65) 35%, rgba(238,244,238,0.25) 62%, rgba(238,244,238,0.03) 100%)",
        }}
      />

      {/* Bottom blend into the next section */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(238,244,238,0.40))",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-24 w-full">
        <div className="text-center md:text-left">
          {/* Academic label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#0a1a0e] mb-7 [text-shadow:0_0_10px_rgba(238,244,238,0.95)]"
          >
            · Graduate Studentt · Korea University · EECSL
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.7 }}
            className="text-5xl md:text-7xl lg:text-[5.25rem] font-bold tracking-[-0.02em] leading-[1.06] text-[#1a3520] mb-7"
          >
            Muhammad Tahir
          </motion.h1>

          {/* Advisor */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55 }}
            className="italic text-sm text-[#0a1a0e] leading-relaxed max-w-xl mb-6 [text-shadow:0_0_10px_rgba(238,244,238,0.95)]"
          >
            Advised by{" "}
            <a
              href="https://home.eecs.korea.ac.kr/professor"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-[#0a1a0e] transition-colors underline underline-offset-4 decoration-[#1a3520]/70 font-medium"
            >
              Prof. Sang Bin Lee
            </a>
          </motion.p>

          {/* Research biography */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55 }}
            className="space-y-3 max-w-xl"
          >
            <p className="text-sm font-semibold leading-relaxed text-black [text-shadow:0_0_14px_rgba(238,244,238,1),0_0_6px_rgba(238,244,238,1)]">
              Research on condition monitoring and fault diagnosis in
              electrical machines.
            </p>

            <p className="text-sm font-semibold leading-relaxed text-black [text-shadow:0_0_14px_rgba(238,244,238,1),0_0_6px_rgba(238,244,238,1)]">
              Graduate student in Electrical and Computer Engineering at
              Korea University and a research assistant in the Electrical
              Energy Conversion System Laboratory (EECSL). Recipient of the
              SK Global Scholarship (2025–2027), a full scholarship for
              master’s study offered jointly by Korea University and SK
              affiliates.
            </p>
          </motion.div>

          {/* Social links and CV */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-5 mt-9"
          >
            <a
              href="mailto:muhammad.tahir@eecs.korea.ac.kr"
              title="Email"
              aria-label="Email"
              className="text-black hover:text-[#0a1a0e] transition-colors duration-200 drop-shadow-[0_0_8px_rgba(238,244,238,1)]"
            >
              <Mail className="w-5 h-5" strokeWidth={2.5} />
            </a>

            <a
              href="YOUR_GITHUB_PROFILE_LINK"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
              className="text-black hover:text-[#0a1a0e] transition-colors duration-200 drop-shadow-[0_0_8px_rgba(238,244,238,1)]"
            >
              <SiGithub className="w-5 h-5" />
            </a>

            <span className="w-px h-5 bg-[#a0c0a8]" />

            <a
              href="/Muhammad-Tahir-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] font-semibold text-black hover:text-[#0a1a0e] transition-colors border border-black/80 hover:border-black bg-[#eef4ee]/92 px-3 py-1.5 shadow-[0_0_12px_rgba(238,244,238,0.95)]"
            >
              CV ↗
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
