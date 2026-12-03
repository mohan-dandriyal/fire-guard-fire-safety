
"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import { GalleryData } from "@/types/template.type";
const Gallery = GalleryData;

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GallerySection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    images,
  } = Gallery;

  const [activeIndex, setActiveIndex] = useState(
    Math.floor(images.length / 2)
  );

  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

  const reduceMotion = useReducedMotion();
  const total = images.length;

  const nextSlide = useCallback(() => {
    if (total > 1) {
      setActiveIndex((prev) => (prev + 1) % total);
    }
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total > 1) {
      setActiveIndex(
        (prev) => (prev - 1 + total) % total
      );
    }
  }, [total]);

  /* Automatic Infinite Slider */
  useEffect(() => {
    if (
      isHovered ||
      isPaused ||
      hasFocus ||
      reduceMotion ||
      total < 2
    ) return;

    const timer = setInterval(nextSlide, 3500);

    return () => clearInterval(timer);
  }, [
    isHovered,
    isPaused,
    hasFocus,
    reduceMotion,
    nextSlide,
    total,
  ]);

  /* Calculate Circular Card Position */
  const getOffset = (index: number) => {
    let offset = index - activeIndex;

    if (offset > total / 2) {
      offset -= total;
    }

    if (offset < -total / 2) {
      offset += total;
    }

    return offset;
  };

  if (!total) return null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative isolate overflow-hidden section-spacing"
    >
      <Container className="max-w-none">

        {/* Section Heading */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: EASE,
          }}
          className="mx-auto mb-8 max-w-[750px]"
        >
          <SectionHeader
            id="gallery-title"
            subtitle={subtitle}
            title={title1}
            accent={title2}
            description={<p>{description}</p>}
            align="center"
          />
        </motion.div>

        {/* Overlapping Gallery Slider */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setHasFocus(false);
            }
          }}
          className="relative"
        >
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 35 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease: EASE,
            }}
            className="relative h-[320px] w-full md:h-[430px] lg:h-[510px]"
          >
            {images.map((item, index) => {
              const offset = getOffset(index);
              const distance = Math.abs(offset);
              const isActive = offset === 0;

              return (
                <motion.button
                  type="button"
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={Gallery.labels.view.replace("{image}", item.alt)}
                  aria-pressed={isActive}
                  aria-hidden={distance > 3}
                  tabIndex={distance > 3 ? -1 : 0}
                  initial={false}
                  animate={{
                    x: `${offset * 48}%`,
                    y: -distance * 22,
                    scale: 1 - distance * 0.055,
                    opacity: distance > 3 ? 0 : 1,
                    zIndex: 20 - distance,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.85,
                    ease: EASE,
                  }}
                  style={{
                    pointerEvents:
                      distance > 3 ? "none" : "auto",
                  }}
                  className="absolute left-1/2 top-1/2 h-[250px] w-[155px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-red-500 md:h-[340px] md:w-[220px] lg:h-[410px] lg:w-[285px]"
                >
                  {/* Image Card */}
                  <div
                    className={`relative h-full w-full overflow-hidden rounded-xl border-2 transition-colors duration-500 ${
                      isActive
                        ? "border-orange-400"
                        : "border-white/50"
                    }`}
                    // style={{
                    //   maskImage:
                    //     "linear-gradient(to bottom, black 0%, black 65%, transparent 100%)",
                    //   WebkitMaskImage:
                    //     "linear-gradient(to bottom, black 0%, black 65%, transparent 100%)",
                    // }}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 155px, (max-width: 1024px) 220px, 285px"
                      className="object-cover"
                    />

                    {/* Inactive Image Dimming */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: distance * 0.09,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.5,
                      }}
                      className="absolute inset-0 bg-black"
                    />
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Slider Controls */}
          <div className="relative z-30 flex items-center justify-center gap-4">

            <button
              type="button"
              onClick={prevSlide}
              aria-label={Gallery.labels.previous}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-red-600 text-red-600 transition-colors hover:bg-red-600 hover:text-white"
            >
              <ArrowLeft size={20} />
            </button>

            {/* Pagination */}
            <div className="flex items-center gap-2">
              {images.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={Gallery.labels.show.replace("{number}", String(index + 1))}
                  aria-current={activeIndex === index}
                  className="size-2 cursor-pointer rounded-full bg-neutral-400/60 transition-colors hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label={Gallery.labels.next}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-red-600 text-red-600 transition-colors hover:bg-red-600 hover:text-white"
            >
              <ArrowRight size={20} />
            </button>

           
          </div>
        </div>
      </Container>
    </section>
  );
}
