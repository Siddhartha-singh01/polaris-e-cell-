"use client";

import { CustomCursor } from "@/components/custom-cursor";
import { Grain } from "@/components/grain";
import { Preloader } from "@/components/preloader";
import { SmoothScroll } from "@/components/smooth-scroll";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Grain />
      <CustomCursor />
      <Preloader />
      {children}
    </>
  );
}
