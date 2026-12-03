"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import Link from "next/link";

type SafetyAssistanceCardProps = {
  title: string;
  description: string;
  url: string;
};

export default function SafetyAssistanceCard({ title, description, url }: SafetyAssistanceCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Link
      href={url}
      className="group relative isolate flex min-h-[198px] w-full flex-1 flex-col items-center justify-center gap-4 overflow-hidden assistance-gradient px-4 py-7 text-center text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c80000]"
    >
      {/* Decorative Circles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 -z-10 size-40 rounded-full border-[20px] border-white/10 transition-transform duration-700 motion-safe:group-hover:scale-125"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 -z-10 size-44 rounded-full border-[25px] border-white/10"
      />

      {/* Shine Effect */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-[70%] w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 motion-safe:group-hover:left-[140%]"
      />

      {/* Animated Phone Icon */}
      <motion.span
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                rotate: [0, -15, 15, -10, 0],
                scale: 1.1,
              }
        }
        transition={{
          duration: 0.6,
        }}
        className="relative grid size-15 shrink-0 place-items-center rounded-full bg-white text-[#e00000]"
      >
        <motion.span
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.4, 1],
                  opacity: [0.4, 0, 0.4],
                }
          }
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-full border border-white"
        />

        <PhoneCall
          size={24}
          aria-hidden="true"
        />
      </motion.span>

      <span className="text-xl font-bold leading-tight">
        {title}
      </span>

      <span className="text-sm text-white/90">
        {description}
      </span>
    </Link>
  );
}
