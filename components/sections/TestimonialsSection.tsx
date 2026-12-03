"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useRef } from "react";
import Image from "next/image";

import {
    motion,
    useReducedMotion,
    type Variants,
} from "framer-motion";

import {
    ArrowUp,
    ArrowDown,
    Quote,
    Star,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import { TestimonialData } from "@/types/template.type";
const Testimonials = TestimonialData;

const EASE = [0.22, 1, 0.36, 1] as const;

const contentVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: EASE,
        },
    },
};

export default function TestimonialsSection() {
    const {
        subtitle,
        title1,
        title2,
        description,
        testimonials,
    } = Testimonials;

    const swiperRef = useRef<SwiperType | null>(null);

    const reduceMotion = useReducedMotion();

    return (
        <section
            id="testimonials"
            aria-labelledby="testimonials-title"
            className="section-padding relative overflow-hidden"
        >
            <Container className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">

                {/* Left Side Content */}
                <motion.div
                    variants={contentVariants}
                    initial={reduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="relative"
                >
                    <motion.div variants={itemVariants}>
                      <SectionHeader
                        id="testimonials-title"
                        subtitle={subtitle}
                        title={title1}
                        accent={title2}
                        description={<p>{description}</p>}
                      />
                    </motion.div>

                    {/* Navigation Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-8 flex items-center gap-4"
                    >
                        <button
                            type="button"
                            aria-label={Testimonials.labels.previous}
                            onClick={() => swiperRef.current?.slidePrev()}
                            className="group grid size-12 cursor-pointer place-items-center rounded-md border border-red-600 text-red-600 transition-colors duration-300 hover:bg-red-600 hover:text-white"
                        >
                            <ArrowUp
                                size={21}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5"
                            />
                        </button>

                        <button
                            type="button"
                            aria-label={Testimonials.labels.next}
                            onClick={() => swiperRef.current?.slideNext()}
                            className="group grid cursor-pointer size-12 place-items-center rounded-md border border-red-600 text-red-600 transition-colors duration-300 hover:bg-red-600 hover:text-white"
                        >
                            <ArrowDown
                                size={21}
                                className="transition-transform duration-300 group-hover:translate-y-0.5"
                            />
                        </button>

                    </motion.div>
                </motion.div>

                {/* Right Side Vertical Slider */}
                <motion.div
                    initial={
                        reduceMotion
                            ? false
                            : { opacity: 0, x: 40 }
                    }
                    whileInView={{
                        opacity: 1,
                        x: 0,
                    }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.9,
                        ease: EASE,
                    }}
                    className="relative min-w-0"
                >
                    <Swiper
                        modules={[Autoplay, A11y]}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        direction="vertical"
                        slidesPerView={1}
                        breakpoints={{ 768: { slidesPerView: 3 } }}
                        centeredSlides={true}
                        initialSlide={1}
                        spaceBetween={20}
                        loop={testimonials.length >= 4}
                        speed={reduceMotion ? 0 : 900}
                        autoplay={
                            reduceMotion
                                ? false
                                : {
                                    delay: 3000,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true,
                                }
                        }
                        onFocusCapture={() => {
                            swiperRef.current?.autoplay?.pause();
                        }}
                        onBlurCapture={(event) => {
                            if (
                                !event.currentTarget.contains(
                                    event.relatedTarget
                                )
                            ) {
                                swiperRef.current?.autoplay?.resume();
                            }
                        }}
                        className="fire-testimonials-swiper h-[220px] md:h-[590px] lg:h-[570px]"
                    >
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.id}>
                                {({ isActive }) => (
                                    <div
                                        className={`relative flex h-full items-center transition-all duration-700 ${isActive
                                                ? "translate-x-0 opacity-100"
                                                : "translate-x-5 opacity-45 md:translate-x-12 lg:translate-x-20"
                                            }`}
                                    >
                                        {/* Testimonial Card */}
                                        <div
                                            className={`relative flex h-full w-full items-center gap-2.5 overflow-hidden rounded-lg border p-3 transition-all duration-700 md:w-[calc(100%-48px)] md:gap-5 md:p-6 lg:w-[calc(100%-80px)] ${isActive
                                                    ? "border-red-600/20 shadow-[0_8px_35px_rgba(185,28,28,0.08)]"
                                                    : "border-neutral-400/20"
                                                }`}
                                        >
                                            {/* Left Border */}
                                            <span
                                                className={`absolute inset-y-0 left-0 w-[5px] rounded-full transition-all duration-700 ${isActive
                                                        ? "bg-linear-to-b from-red-600 to-orange-500"
                                                        : "bg-neutral-400/40"
                                                    }`}
                                            />

                                            {/* Customer Avatar */}
                                            <div
                                                className={`relative size-12 shrink-0 overflow-hidden rounded-full border-2 transition-all duration-700 md:size-[90px] ${isActive
                                                        ? "border-red-600/40"
                                                        : "border-transparent"
                                                    }`}
                                            >
                                                <Image
                                                    src={testimonial.avatar}
                                                    alt={testimonial.name}
                                                    fill
                                                    sizes="(min-width: 768px) 90px, 48px"
                                                    className="object-cover"
                                                />
                                            </div>

                                            {/* Testimonial Content */}
                                            <div className="relative min-w-0 flex-1">

                                                {/* Customer Name */}
                                                <h3 className="pr-7 text-base font-bold md:text-lg">
                                                    {testimonial.name}
                                                </h3>

                                                {/* Customer Location */}
                                                <p className="mt-0.5 text-[11px] opacity-60 md:text-xs">
                                                    {testimonial.location}
                                                </p>

                                                {/* Rating */}
                                                <div
                                                    aria-label={Testimonials.labels.rating.replace("{rating}", String(testimonial.rating)).replace("{max}", String(Testimonials.maxRating))}
                                                    className="mt-2 flex items-center gap-0.5"
                                                >
                                                    {Array.from(
                                                        { length: Testimonials.maxRating },
                                                        (_, index) => (
                                                            <Star
                                                                key={index}
                                                                size={12}
                                                                className={
                                                                    index < testimonial.rating
                                                                        ? "fill-orange-500 text-orange-500"
                                                                        : "text-neutral-400"
                                                                }
                                                            />
                                                        )
                                                    )}
                                                </div>

                                                {/* Review */}
                                                <p className="mt-2 text-xs leading-5 opacity-75 md:text-sm md:leading-6">
                                                    {testimonial.quote}
                                                </p>
                                            </div>

                                            {/* Quote Icon */}
                                            <Quote
                                                size={30}
                                                strokeWidth={1.5}
                                                className={`absolute right-4 top-4 transition-colors duration-700 ${isActive
                                                        ? "fill-red-600/15 text-red-600"
                                                        : "fill-neutral-400/10 text-neutral-400/40"
                                                    }`}
                                            />
                                        </div>
                                    </div>
                                )}
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            </Container>
        </section>
    );
}
