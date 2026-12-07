"use client";

import Container from "@/components/common/Container";
import { useRef, useState } from "react";
import Image from "next/image";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowRight,
  ArrowLeft,
  Flame,
} from "lucide-react";

import { Swiper, SwiperSlide, type SwiperRef } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  A11y,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import { HeroData } from "@/types/template.type";

const Hero  = HeroData;

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

export default function HeroSection() {
  const { slides, settings } = Hero;

  const swiperRef = useRef<SwiperRef>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label={Hero.labels.section}
      className="relative isolate grid min-h-[calc(55dvh+80px)] min-w-0 overflow-hidden bg-background text-white sm:min-h-[calc(100dvh-var(--site-header-height,91px))] lg:min-h-[90vh]"
    >
      <Swiper
        ref={swiperRef}
        modules={[
          Autoplay,
          EffectFade,
          A11y,
        ]}
        slidesPerView={1}
        loop={slides.length > 1}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={reduceMotion ? 0 : settings.speed}
        autoplay={
          settings.autoplay && !reduceMotion
            ? {
                delay: settings.interval,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        onSlideChange={(swiper) =>
          setActiveIndex(swiper.realIndex)
        }
        className="fire-hero-swiper w-full min-w-0"
      >
        {slides.map((slide, index) => {
          const isActive = activeIndex === index;

          return (
            <SwiperSlide key={slide.id} className="grid! h-auto!">
              <div className="relative isolate grid overflow-hidden">
                {/* Animated Background */}
                <motion.div
                  initial={false}
                  animate={{
                    scale: reduceMotion
                      ? 1
                      : isActive
                        ? 1.06
                        : 1,
                  }}
                  transition={{
                    duration: reduceMotion
                      ? 0
                      : settings.interval / 1000,
                    ease: "linear",
                  }}
                  className="absolute inset-0 -z-20"
                >
                  <Image
                    src={slide.image1}
                    alt={slide.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover object-[25%_center] lg:object-center"
                  />
                </motion.div>

                {/* Background Overlay */}
                <div className="absolute inset-0 -z-10 bg-black/65 lg:bg-transparent lg:bg-linear-to-l lg:from-black/90 lg:via-black/35 lg:to-transparent" />

                <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-transparent to-black/20" />

                {/* Main Content */}
                <Container className="section-padding grid items-center lg:grid-cols-[0.9fr_1.1fr]">

                  {/* Firefighter Image Space */}
                  <div className="hidden lg:block" />

                  {/* Animated Text */}
                  <motion.div
                    variants={containerVariants}
                    initial={reduceMotion ? false : "hidden"}
                    animate={
                      reduceMotion || isActive
                        ? "visible"
                        : "hidden"
                    }
                    className="relative mb-10 w-full text-center lg:text-right"
                  >
                    {/* Subtitle */}
                    <motion.div
                      variants={contentVariants}
                      className="mb-4 flex items-center justify-center gap-3 sm:mb-6 lg:justify-end"
                    >
                      <Flame
                        size={22}
                        className="text-red-500"
                      />

                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200 md:text-sm">
                        {slide.subtitle}
                      </span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                      variants={contentVariants}
                      className="text-[clamp(2.5rem,9vw,7rem)] font-bold leading-[1.05] tracking-tight [overflow-wrap:anywhere] lg:text-[clamp(3.5rem,7vw,7rem)]"
                    >
                      {slide.title1}{" "}

                      <span className="bg-linear-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                        {slide.title2}
                      </span>
                    </motion.h1>

                    {/* Divider */}
                    <motion.div
                      variants={contentVariants}
                      className="my-4 ml-auto h-[3px] w-24 bg-linear-to-r from-red-600 to-orange-500 max-lg:mx-auto sm:my-7"
                    />

                    {/* Description */}
                    <motion.p
                      variants={contentVariants}
                      className="ml-auto max-w-[540px] text-base leading-8 text-white/80 md:text-lg"
                    >
                      {slide.description}
                    </motion.p>

                  </motion.div>
                </Container>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {slides.length > 1 && (
        <Container className="absolute inset-x-0 bottom-6 z-20 flex justify-center gap-3 lg:justify-end">
          <button
            type="button"
            aria-label={Hero.labels.previous}
            onClick={() => swiperRef.current?.swiper.slidePrev()}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/50 bg-black/50 transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={Hero.labels.next}
            onClick={() => swiperRef.current?.swiper.slideNext()}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/50 bg-black/50 transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300"
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </Container>
      )}

      <div className="absolute inset-x-0 bottom-0 z-30 h-[3px] bg-linear-to-r from-red-800 via-orange-500 to-red-800" />
    </section>
  );
}
