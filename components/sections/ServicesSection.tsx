"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useState } from "react";
import Image from "next/image";

import {
  motion,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FireExtinguisher,
  BellRing,
  Wrench,
  Users,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import { ServicesData } from "@/types/template.type";
const Services = ServicesData;

const EASE = [0.22, 1, 0.36, 1] as const;

const serviceIcons: Record<string, LucideIcon> = {
  FaShieldAlt: ShieldCheck,
  FaFireExtinguisher: FireExtinguisher,
  FaBell: BellRing,
  FaTools: Wrench,
  FaUsers: Users,
  FaClipboardCheck: ClipboardCheck,
};

export default function ServicesSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    services,
  } = Services;

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-hidden bg-[#faf8f6] section-spacing"
    >
      <Container>

        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: EASE }}
          className="mx-auto mb-8 max-w-[800px] text-[#170e0b]"
        >
          <SectionHeader
            id="services-title"
            subtitle={subtitle}
            title={title1}
            accent={title2}
            description={<p>{description}</p>}
            align="center"
          />
        </motion.div>

        {/* Services Slider */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: EASE,
          }}
        >
          <Swiper
            modules={[Autoplay, A11y]}
            onSwiper={setSwiper}
            onSlideChange={(instance) =>
              setActiveIndex(instance.realIndex)
            }
            slidesPerView={1}
            spaceBetween={16}
            speed={reduceMotion ? 0 : 800}
            loop={services.length >= 5}
            autoplay={
              reduceMotion
                ? false
                : {
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            className="fire-services-swiper"
          >
            {services.map((service, index) => {
              const isActive = activeIndex === index;

              const Icon =
                serviceIcons[service.icon] || ShieldCheck;

              return (
                <SwiperSlide key={service.id}>
                  <button
                    type="button"
                    onClick={() => swiper?.slideToLoop(index)}
                    aria-label={Services.labels.card.replace("{title}", service.title).replace("{description}", service.description)}
                    aria-pressed={isActive}
                    className="group relative isolate block h-[340px] w-full cursor-pointer overflow-hidden rounded-xl assistance-gradient text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 lg:h-[380px]"
                  >
                    <AnimatePresence initial={false}>

                      {isActive ? (
                        /* Active Card: Image and Title */
                        <motion.div
                          key="active"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.5,
                          }}
                          className="absolute inset-0 z-10"
                        >
                          <motion.div
                            initial={
                              reduceMotion
                                ? false
                                : { scale: 1.15 }
                            }
                            animate={{ scale: 1 }}
                            transition={{
                              duration: reduceMotion ? 0 : 1,
                              ease: EASE,
                            }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={service.image}
                              alt={service.title}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                              className="object-cover"
                            />
                          </motion.div>

                          {/* Image Overlay */}
                          <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/20 to-transparent" />

                          {/* Service Title */}
                          <motion.div
                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0, y: 20 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.6,
                              ease: EASE,
                            }}
                            className="absolute inset-x-0 bottom-0 p-6"
                          >
                            <div className="flex items-center gap-3">
                              <span className="h-10 w-1 shrink-0 rounded-full bg-red-600" />

                              <h3 className="text-2xl font-bold leading-tight text-white">
                                {service.title}
                              </h3>
                            </div>
                          </motion.div>
                        </motion.div>
                      ) : (
                        /* Inactive Card: Icon and Content */
                        <motion.div
                          key="inactive"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.4,
                          }}
                          className="absolute inset-0 flex flex-col justify-center overflow-hidden assistance-gradient p-6 text-white"
                        >
                          {/* Decorative Circle */}
                          <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full border-[25px] border-white/5" />

                          {/* Service Icon */}
                          <div className="relative mb-6 grid size-14 shrink-0 place-items-center rounded-lg border border-white/40 bg-white/5">
                            <Icon
                              size={30}
                              strokeWidth={1.6}
                            />
                          </div>

                          <h3 className="relative text-xl font-bold leading-snug lg:text-2xl">
                            {service.title}
                          </h3>

                          <div className="my-4 h-px w-10 bg-white/40" />

                          <p className="relative text-sm leading-6 text-white/80">
                            {service.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Bottom Accent */}
                    <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-linear-to-r from-red-600 to-orange-500" />
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Slider Controls */}
          <div className="mt-9 flex items-center justify-between gap-4">

            {/* Custom Pagination */}
            <div className="flex items-center gap-2">
              {services.map((service, index) => (
                <button
                  type="button"
                  key={service.id}
                  aria-label={Services.labels.show.replace("{number}", String(index + 1))}
                  aria-current={activeIndex === index}
                  onClick={() => swiper?.slideToLoop(index)}
                  className="size-2 cursor-pointer rounded-full bg-neutral-400/60 transition-colors hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={Services.labels.previous}
                onClick={() => swiper?.slidePrev()}
                className="grid size-11 place-items-center rounded-full border border-red-700 text-red-700 transition-colors hover:bg-red-700 hover:text-white"
              >
                <ArrowLeft size={20} />
              </button>

              <button
                type="button"
                aria-label={Services.labels.next}
                onClick={() => swiper?.slideNext()}
                className="grid size-11 place-items-center rounded-full border border-red-700 text-red-700 transition-colors hover:bg-red-700 hover:text-white"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
