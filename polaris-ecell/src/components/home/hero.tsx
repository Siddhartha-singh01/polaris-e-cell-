"use client";

import { motion } from "motion/react";
import { MagneticButton } from "@/components/magnetic-button";
import { LogoMark } from "@/components/logo";

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden pt-20">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-linear-to-t from-ink via-ink/50 to-transparent" />

      <div className="relative z-[2] mx-auto flex min-h-[calc(100dvh-4rem)] max-w-7xl flex-col justify-end px-4 pb-10 sm:px-6 sm:pb-14">
        <div className="flex flex-col-reverse items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 flex-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="font-mono mb-6 text-[11px] tracking-[0.28em] text-brand uppercase"
            >
              Break through constants · BLR · ’26
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.22,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display max-w-[12ch] text-[14vw] leading-[0.82] font-extrabold tracking-[-0.05em] drop-shadow-[0_8px_40px_rgba(0,0,0,0.65)] sm:text-[11vw] lg:text-[7.4rem]"
            >
              DON’T
              <br />
              WAIT TO
              <br />
              <span className="text-brand">GRADUATE.</span>
            </motion.h1>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <LogoMark
              size={420}
              priority
              alt="E-Cell Polaris · Break through constants"
              className="h-32 w-32 sm:h-44 sm:w-44 lg:h-56 lg:w-56"
            />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 max-w-md text-base leading-7 text-paper/80 sm:text-lg"
        >
          Year-1 founders. Real startups. A Gen Z engineering college that
          already ships. The north star is this way.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <MagneticButton href="/join">Pitch your idea</MagneticButton>
          <MagneticButton href="/join" variant="ghost">
            Join the cell
          </MagneticButton>
        </motion.div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-5">
          <p className="font-mono text-[10px] tracking-[0.24em] text-mute uppercase">
            Drag the void · scroll the grid
          </p>
          <span className="h-10 w-px bg-brand" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
