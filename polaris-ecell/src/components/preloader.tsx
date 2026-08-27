"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogoMark } from "@/components/logo";

const FRAMES = ["NORTHSTAR", "N0RTHSTAR", "NOR7HSTAR", "NORTH5TAR", "NORTHSTAR"];

export function Preloader() {
  const [show, setShow] = useState(true);
  const [frame, setFrame] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("polar-preloader") === "1") {
      const hide = window.setTimeout(() => setShow(false), 0);
      return () => window.clearTimeout(hide);
    }

    const tick = window.setInterval(() => {
      setFrame((value) => (value + 1) % FRAMES.length);
      setProgress((value) => Math.min(100, value + 8));
    }, 90);

    const done = window.setTimeout(() => {
      setProgress(100);
      setShow(false);
      sessionStorage.setItem("polar-preloader", "1");
    }, 1600);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-5 py-6 sm:px-8"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.28em] text-mute uppercase">
            <span>E-CELL // POLARIS</span>
            <span>BLR · 026</span>
          </div>
          <div className="flex flex-col items-center gap-6">
            <LogoMark
              size={320}
              priority
              alt="E-Cell Polaris · Break through constants"
              className="h-40 w-40 sm:h-52 sm:w-52"
            />
            <p className="font-display text-4xl font-extrabold tracking-tight text-paper sm:text-6xl">
              {FRAMES[frame]}
            </p>
            <p className="font-mono text-[11px] tracking-[0.3em] text-brand uppercase">
              break through constants
            </p>
          </div>
          <div>
            <div className="mb-3 flex justify-between font-mono text-[10px] tracking-[0.2em] text-mute uppercase">
              <span>loading</span>
              <span>{progress}%</span>
            </div>
            <div className="h-[2px] w-full bg-ink-3">
              <motion.div
                className="h-full bg-brand"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.12 }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
