

"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useState } from "react";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  Plus,
  Minus,
  ShieldCheck,
} from "lucide-react";

import { FaqData } from "@/types/template.type";
const Faq = FaqData;

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },
};

export default function FaqSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    faqs,
  } = Faq;

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const reduceMotion = useReducedMotion();

  const toggleFaq = (index: number) => {
    setActiveIndex((prev) =>
      prev === index ? null : index
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-hidden section-spacing"
    >
      {/* Decorative Background Icon */}
      <ShieldCheck
        aria-hidden="true"
        strokeWidth={0.5}
        className="pointer-events-none absolute -right-32 top-10 -z-10 size-[500px] rotate-12 text-red-600/[0.035]"
      />

      <Container className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">

        {/* Left Side Content */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="faq-title"
              subtitle={subtitle}
              title={title1}
              accent={title2}
              description={<p>{description}</p>}
            />
          </motion.div>

          {/* FAQ Image */}
          <motion.div
            variants={itemVariants}
            className="relative mt-8"
          >
            <div className="group relative h-[300px] overflow-hidden rounded-tl-[60px] rounded-br-[60px] md:h-[350px]">

              <Image
                src={image}
                alt={Faq.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className={`object-cover ${
                  reduceMotion
                    ? ""
                    : "transition-transform duration-1000 group-hover:scale-105"
                }`}
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

              {/* Decorative Image Label */}
              <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
                <ShieldCheck
                  size={28}
                  className="text-orange-400"
                />

                <span className="text-sm font-semibold">
                  {Faq.imageLabel}
                </span>
              </div>
            </div>

            {/* Decorative Border */}
            <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-32 w-32 rounded-br-[65px] border-b-2 border-r-2 border-red-600" />
          </motion.div>

        </motion.div>

        {/* Right Side FAQ Accordion */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={faq.id}
                variants={itemVariants}
                className={`relative overflow-hidden rounded-lg border transition-colors duration-500 ${
                  isActive
                    ? "border-red-600/50 bg-red-600/[0.035]"
                    : "border-neutral-400/25 hover:border-red-600/40"
                }`}
              >
                {/* Active Left Border */}
                <motion.span
                  initial={false}
                  animate={{
                    scaleY: isActive ? 1 : 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    ease: EASE,
                  }}
                  className="absolute inset-y-0 left-0 w-[4px] origin-top bg-linear-to-b from-red-600 to-orange-500"
                />

                {/* FAQ Question */}
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${faq.id}`}
                    aria-expanded={isActive}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() => toggleFaq(index)}
                    className="group flex w-full cursor-pointer items-center gap-4 px-4 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-red-600 md:gap-5 md:px-5 md:py-3"
                  >
                    {/* Question */}
                    <span
                      className={`flex-1 text-sm font-semibold leading-relaxed transition-colors duration-300 md:text-base ${
                        isActive
                          ? "text-red-600"
                          : "group-hover:text-red-600"
                      }`}
                    >
                      {faq.question}
                    </span>

                    {/* Toggle Icon */}
                    <motion.span
                      initial={false}
                      animate={{
                        rotate: isActive ? 180 : 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.4,
                        ease: EASE,
                      }}
                      className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 md:size-10 ${
                        isActive
                          ? "bg-linear-to-br from-red-600 to-orange-600 text-white"
                          : "border border-neutral-400/30 text-red-600"
                      }`}
                    >
                      {isActive ? (
                        <Minus size={19} />
                      ) : (
                        <Plus size={19} />
                      )}
                    </motion.span>
                  </button>
                </h3>

                {/* Animated FAQ Answer */}
                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-button-${faq.id}`}
                >
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="answer"
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.45,
                          ease: EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 md:px-5">

                          <div className="mb-4 h-px w-full bg-red-600/15" />

                          <p className="text-sm leading-7 opacity-75">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
