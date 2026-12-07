

"use client";

import Container from "@/components/common/Container";
import Brand from "@/components/common/Brand";
import Link from "next/link";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  PhoneCall,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import type { IconType } from "react-icons";

import { BrandData, FooterData } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const socialIcons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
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

export default function Footer() {
  const {
    labels,
    aboutLink,
    description,
    socialLinks,
    quickLinks,
    contactInfo,
    copyrightText,
    creditLink,
  } = FooterData;

  const reduceMotion = useReducedMotion();

  const contactItems = [
    {
      id: "phone",
      icon: PhoneCall,
      title: contactInfo.phoneTitle,
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/\s/g, "")}`,
    },
    {
      id: "email",
      icon: Mail,
      title: contactInfo.emailTitle,
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
    },
    {
      id: "address",
      icon: MapPin,
      title: contactInfo.addressTitle,
      value: contactInfo.address,
      href: null,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="relative isolate overflow-hiddena">


      <Container>

        {/* Main Footer */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-8 py-10 md:grid-cols-2 md:py-12 lg:my-5 lg:grid-cols-[0.8fr_1.7fr_1fr] lg:py-14"
        >

          {/* Left: Brand and Social Links */}
          <motion.div variants={itemVariants}>

            <Brand
              href={BrandData.homeUrl}
              aria-label={labels.home.replace("{brand}", BrandData.name)}
              {...BrandData.footerLogo}
            />

            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-flame">
              {labels.tagline}
            </p>

            {/* Social Media */}
            <div className="mt-8">
              <h3 className="mb-4 text-sm font-bold">
                {labels.follow}
              </h3>

              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.icon];

                  if (!Icon) return null;

                  return (
                    <motion.a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { y: -4 }
                      }
                      whileTap={
                        reduceMotion
                          ? undefined
                          : { scale: 0.95 }
                      }
                      className="grid size-10 place-items-center rounded-full border border-neutral-400/30 transition-colors duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
                    >
                      <Icon size={15} />
                    </motion.a>
                  );
                })}
              </div>

            </div>
          </motion.div>

          {/* Center: Navigation and About Us */}
          <motion.div
            variants={itemVariants}
            className="lg:border-l lg:border-neutral-400/20 lg:pl-8"
          >

            {/* Horizontal Navigation */}
            <nav aria-label={labels.navigation}>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-4">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.url}
                      className="group relative inline-block text-sm font-semibold transition-colors duration-300 hover:text-flame"
                    >
                      {link.label}

                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* About Content */}
            <div className="mt-8 border-t border-neutral-400/20 pt-7">

              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-7 bg-red-600" />

                <h3 className="text-xl font-bold">
                  {labels.about}
                </h3>
              </div>

              <p className="max-w-[540px] text-sm leading-7 opacity-65">
                {description}
              </p>

              <Link
                href={aboutLink.url}
                className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-flame"
              >
                {aboutLink.label}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>

          </motion.div>

          {/* Right: Contact Information */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-1 lg:border-l lg:border-neutral-400/20 lg:pl-8"
          >

            <div className="mb-6 flex items-center gap-3">
              <span className="h-[3px] w-7 bg-red-600" />

              <h3 className="text-xl font-bold">
                {labels.contact}
              </h3>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">

              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="group flex items-start gap-3"
                  >
                    <div className="grid size-10 shrink-0 place-items-center rounded-md bg-red-600/10 text-flame transition-colors duration-300 group-hover:bg-red-600 group-hover:text-white">
                      <Icon size={18} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0">

                      <h4 className="text-xs font-semibold uppercase tracking-wide opacity-50">
                        {item.title}
                      </h4>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-1 block break-all text-sm font-medium transition-colors duration-300 hover:text-flame"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 whitespace-pre-line text-sm font-medium leading-6">
                          {item.value}
                        </p>
                      )}

                    </div>
                  </div>
                );
              })}

            </div>

          </motion.div>
        </motion.div>

        {/* Bottom Copyright Section */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="flex flex-col items-center justify-between gap-5 border-t border-neutral-400/20 py-3 sm:flex-row"
        >

          <p className="text-center text-xs leading-6 text-muted sm:text-left md:text-sm">
            {copyrightText}{" "}
            <a
              href={creditLink.url}
              className="font-semibold text-flame underline underline-offset-2 hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {creditLink.label}
            </a>
          </p>

          {/* Back to top */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label={labels.backToTop}
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.95 }
            }
            className="group flex shrink-0 cursor-pointer items-center gap-3 text-xs font-semibold uppercase tracking-wider"
          >
            {labels.backToTop}

            <span className="grid size-10 place-items-center rounded-full bg-red-600 text-white transition-colors duration-300 group-hover:bg-red-800">
              <ArrowUp
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </span>
          </motion.button>

        </motion.div>
      </Container>
    </footer>
  );
}
