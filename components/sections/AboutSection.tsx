
"use client";

import SafetyAssistanceCard from "@/components/common/SafetyAssistanceCard";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { AboutData } from "@/types/template.type";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

const viewport = {
  once: true,
  amount: 0.15,
} as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: EASE,
    },
  },
};

const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: EASE,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.95,
      ease: EASE,
    },
  },
};

export default function AboutSection() {
  const {
    subtitle,
    title1,
    title2,
    description1,
    description2,
    stats,
    imageMain,
    imageAlt,
    contactCard,
    servicesLink,
    rating,
    experienceStatId,
  } = AboutData;

  const reviewRating = stats.find(
    ({ id }) => id === rating.statId
  );

  const experience = stats.find(
    ({ id }) => id === experienceStatId
  );

  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const imageOverlayRef = useRef<HTMLDivElement>(null);

  // GSAP cinematic image reveal
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        if (
          !imageWrapperRef.current ||
          !photoRef.current ||
          !imageOverlayRef.current
        ) {
          return;
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: imageWrapperRef.current,
            start: "top 85%",
            once: true,
          },
          defaults: {
            ease: "power3.inOut",
          },
        });

        timeline
          .fromTo(
            imageWrapperRef.current,
            {
              clipPath: "inset(0% 100% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
            },
            0
          )
          .fromTo(
            photoRef.current,
            {
              scale: 1.18,
            },
            {
              scale: 1,
              duration: 1.8,
              ease: "power3.out",
            },
            0
          )
          .fromTo(
            imageOverlayRef.current,
            {
              xPercent: 0,
            },
            {
              xPercent: 101,
              duration: 1.1,
              ease: "power4.inOut",
            },
            0.15
          );
      },
      sectionRef
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
       style={{ marginBottom: "0px", marginTop: "0px" }}
      aria-labelledby="about-title"
      className="section-spacing relative pt-20 isolate overflow-hidden bg-[#fffaf4] text-[#1d1512]"
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 -z-10 size-[500px] rounded-full border-[60px] border-[#a83a0c]/[0.025]"
      />

      <Container className="grid items-stretch gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">

        {/* Left Side Image */}
        <div
          ref={imageWrapperRef}
          className="group relative min-h-80 overflow-hidden bg-[#20130d] lg:min-h-[460px]"
        >
          {/* Main Image */}
          <div
            ref={photoRef}
            className="absolute inset-0"
          >
            <Image
              src={imageMain}
              alt={imageAlt}
              fill
              sizes="(min-width: 1366px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[center_32%] transition-transform duration-1000 motion-safe:group-hover:scale-105"
            />
          </div>

          {/* Image Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#20130d]/45 via-transparent to-transparent"
          />

          {/* Animated Image Reveal Overlay */}
          <div
            ref={imageOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 translate-x-full bg-linear-to-br from-[#ff6500] to-[#c80000]"
          />

          {/* Decorative Corner */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.7 }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={viewport}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 1,
              ease: EASE,
            }}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-5 size-16 border-b-2 border-l-2 border-orange-400"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.7 }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={viewport}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 1,
              ease: EASE,
            }}
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-5 size-16 border-r-2 border-t-2 border-orange-400"
          />
        </div>

        {/* Right Side Content */}
        <motion.div
          variants={containerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          className="min-w-0 self-center"
        >
          {/* Section Header */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUp}
          >
            <SectionHeader
              id="about-title"
              subtitle={subtitle}
              title={title1}
              accent={title2}
            />
          </motion.div>

          <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:mt-8">

            {/* Contact and Rating Cards */}
            <motion.div
              variants={containerVariants}
              className="flex flex-col"
            >
              {/* Contact Card */}
              <motion.div
                variants={
                  prefersReducedMotion
                    ? undefined
                    : cardVariants
                }
                className="flex flex-1"
              >
                <SafetyAssistanceCard {...contactCard} />
              </motion.div>

              {/* Rating Card */}
              {reviewRating && (
                <motion.div
                  variants={
                    prefersReducedMotion
                      ? undefined
                      : fadeUp
                  }
                  className="group flex flex-wrap items-center justify-center gap-2 overflow-hidden bg-[#f2e8dd] px-4 py-4 text-sm"
                >
                  <motion.span
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            rotate: 180,
                            scale: 1.2,
                          }
                    }
                    transition={{
                      duration: 0.5,
                      ease: EASE,
                    }}
                  >
                    <Star
                      size={18}
                      className="fill-[#a83a0c] text-[#a83a0c]"
                      aria-hidden="true"
                    />
                  </motion.span>

                  <strong className="text-base">
                    {reviewRating.number}/{rating.max}
                  </strong>

                  <span className="text-[#53453c]">
                    {reviewRating.text}
                  </span>
                </motion.div>
              )}
            </motion.div>

            {/* About Description */}
            <motion.div
              variants={containerVariants}
              className="space-y-3 text-sm leading-7 text-[#53453c] md:text-base"
            >
              {/* Experience */}
              {experience && (
                <motion.div
                  variants={
                    prefersReducedMotion
                      ? undefined
                      : fadeRight
                  }
                  className="flex items-center gap-3"
                >
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? false
                        : { scaleX: 0 }
                    }
                    whileInView={{ scaleX: 1 }}
                    viewport={viewport}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.8,
                      ease: EASE,
                    }}
                    className="h-[3px] w-7 shrink-0 origin-left bg-[#a83a0c]"
                  />

                  <p className="font-bold text-[#a83a0c]">
                    {experience.number}
                    {experience.suffix}{" "}
                    {experience.text}
                  </p>
                </motion.div>
              )}

              {/* First Description */}
              <motion.p
                variants={
                  prefersReducedMotion
                    ? undefined
                    : fadeUp
                }
              >
                {description1}
              </motion.p>

              {/* Second Description */}
              <motion.p
                variants={
                  prefersReducedMotion
                    ? undefined
                    : fadeUp
                }
              >
                {description2}
              </motion.p>

              {/* Services Button */}
              <motion.div
                variants={
                  prefersReducedMotion
                    ? undefined
                    : fadeUp
                }
                className="pt-2"
              >
                <Link
                  href={servicesLink.url}
                  className="group relative isolate inline-flex min-h-11 items-center gap-3 overflow-hidden bg-[#20130d] px-5 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a83a0c]"
                >
                  {/* Animated Button Background */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-linear-to-r from-[#a83a0c] to-[#c80000] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />

                  {servicesLink.label}

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
