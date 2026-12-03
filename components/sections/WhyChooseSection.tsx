
"use client";

import SafetyAssistanceCard from "@/components/common/SafetyAssistanceCard";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowUpRight,
  ShieldCheck,
  UserRoundCheck,
  FireExtinguisher,
  ClipboardCheck,
  Headset,
  type LucideIcon,
} from "lucide-react";

import { WhatWeDo } from "@/types/template.type";

const MotionContainer = motion.create(Container);

const EASE = [0.22, 1, 0.36, 1] as const;

const featureIcons: Record<string, LucideIcon> = {
  FaShieldAlt: ShieldCheck,
  FaUserShield: UserRoundCheck,
  FaFireExtinguisher: FireExtinguisher,
  FaClipboardCheck: ClipboardCheck,
  FaHeadset: Headset,
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const leftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

const rightVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: EASE,
    },
  },
};

export default function WhyChooseUsSection() {
  const {
    subtitle,
    title1,
    title2,
    title3,
    description,
    image,
    imageAlt,
    contactLink,
    contactCard,
    featuresHeading,
    features,
  } = WhatWeDo;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-title"
      className="section-spacing relative isolate overflow-hidden bg-[#170e0b] text-white"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#8b250b30,transparent_65%)]"
      />

      {/* Decorative Background Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 650"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      >
        <path
          d="M-100 20 C400 20 400 600 950 300 S1400 100 1600 200"
          fill="none"
          stroke="white"
          strokeWidth="35"
          opacity="0.025"
        />

        <path
          d="M-100 400 C400 750 800 100 1550 500"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          opacity="0.08"
        />
      </svg>

      {/* Top Decorative Border */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-red-600/70 to-transparent" />

      <MotionContainer
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.05fr_1.15fr] lg:gap-6"
      >
        {/* Left Content */}
        <motion.div
          variants={leftVariants}
          className="relative z-10"
        >
          <SectionHeader
            id="why-choose-title"
            subtitle={subtitle}
            title={<>{title1} {title2}</>}
            accent={title3}
            description={<p>{description}</p>}
            tone="orange"
          />

          <Link
            href={contactLink.url}
            className="group mt-8 inline-flex items-center gap-5 border border-orange-500/50 px-6 py-4 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 hover:border-orange-600 hover:bg-orange-600"
          >
            {contactLink.label}

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Center Firefighter Image */}
        <motion.div
          variants={imageVariants}
          className="relative mx-auto flex h-[420px] w-full max-w-[440px] items-end justify-center self-end md:h-[500px] lg:h-[570px]"
        >
          {/* Decorative Circle */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[42%] -z-10 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/15"
          />

          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[42%] -z-10 aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/10"
          />

          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 90vw, 440px"
            className="object-contain object-bottom"
          />

          {/* Contact Card */}
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -5 }}
            className="absolute bottom-0 left-0 z-20 flex w-[min(100%,230px)] shadow-2xl lg:-left-10"
          >
            <SafetyAssistanceCard {...contactCard} />
          </motion.div>
        </motion.div>

        {/* Right Side Features */}
        <motion.div
          variants={containerVariants}
          className="relative z-10"
        >
          <motion.h3
            variants={rightVariants}
            className="mb-7 text-2xl font-bold md:text-3xl"
          >
            {featuresHeading.title}{" "}
            <span className="text-orange-500">
              {featuresHeading.accent}
            </span>
          </motion.h3>

          <div className="space-y-5">
            {features.map((feature) => {
              const Icon =
                featureIcons[feature.icon] || ShieldCheck;

              return (
                <motion.div
                  key={feature.id}
                  variants={rightVariants}
                  className="group flex items-start gap-4"
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-500 transition-colors duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white">
                    <Icon size={18} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white transition-colors group-hover:text-orange-400 md:text-base">
                      {feature.title}
                    </h4>

                    <p className="mt-1 text-xs leading-6 text-white/55 md:text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </MotionContainer>

      {/* Bottom Border */}
      <div className="absolute inset-x-0 bottom-0 z-30 h-[3px] bg-linear-to-r from-red-800 via-orange-500 to-red-800" />
    </section>
  );
}
