"use client";

import type { ReactNode } from "react";
import { FloatingDecor } from "@/components/FloatingDecor";

type Props = {
  background: string;
  decorTone?: "light" | "dark";
  children: ReactNode;
  className?: string;
};

export function SlideShell({ background, decorTone = "light", children, className = "" }: Props) {
  return (
    <div className={`relative min-h-full w-full overflow-hidden ${background}`}>
      <FloatingDecor tone={decorTone} />
      <div className={`relative z-10 flex min-h-full flex-col px-5 pt-2 pb-4 ${className}`}>
        {children}
      </div>
    </div>
  );
}
