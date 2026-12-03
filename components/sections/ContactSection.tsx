"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useState, type FormEvent } from "react";
import Image from "next/image";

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
  ShieldCheck,
  UserRound,
  Phone,
  MessageSquare,
} from "lucide-react";

import { ContactData } from "@/types/template.type";
const Contact = ContactData;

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
      duration: 0.8,
      ease: EASE,
    },
  },
};

const inputClass =
  "w-full border border-white/15 bg-white/[0.04] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/40 focus:border-orange-500 focus:bg-white/[0.07]";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    contactInfo,
    form,
    image,
  } = Contact;

  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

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

  const fields = [
    {
      name: "fullName",
      type: "text",
      placeholder: form.fields.fullName,
      autoComplete: "name",
      icon: UserRound,
    },
    {
      name: "email",
      type: "email",
      placeholder: form.fields.email,
      autoComplete: "email",
      icon: Mail,
    },
    {
      name: "phone",
      type: "tel",
      placeholder: form.fields.phone,
      autoComplete: "tel",
      icon: Phone,
    },
  ] as const;

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus(form.success);
      setFormData(initialForm);
    } catch {
      setStatus(form.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-spacing relative isolate overflow-hidden bg-[#170e0b] text-white"
    >
      {/* Background Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_left,#9b200b35,transparent_65%)]"
      />

      {/* Decorative Background Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      >
        <path
          d="M-100 100 C400 500 850 -100 1550 350"
          fill="none"
          stroke="white"
          strokeWidth="45"
          opacity="0.025"
        />

        <path
          d="M-100 450 C400 800 950 100 1550 600"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          opacity="0.08"
        />
      </svg>

      {/* Background Shield */}
      <ShieldCheck
        aria-hidden="true"
        strokeWidth={0.5}
        className="pointer-events-none absolute -right-24 -top-20 -z-10 size-[450px] rotate-12 text-white/[0.025]"
      />

      <Container className="relative grid items-end gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">

        {/* Left Side Firefighter Image */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: -50 }
          }
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 1.1,
            ease: EASE,
          }}
          className="relative order-2 mx-auto flex h-[400px] w-full max-w-[550px] items-end justify-center md:h-[500px] lg:order-1 lg:h-full lg:min-h-[650px]"
        >
          {/* Image Background Glow */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -z-10 h-[80%] w-[90%] -translate-x-1/2 rounded-full bg-red-600/15 blur-[100px]"
          />

          {/* Decorative Circle */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/10"
          />

          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/10"
          />

          <Image
            src={image}
            alt={Contact.imageAlt}
            fill
            sizes="(max-width: 1024px) 90vw, 550px"
            className="object-contain object-bottom"
          />
        </motion.div>

        {/* Right Side Content */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative order-1 lg:order-2"
        >
          <motion.div variants={itemVariants}>
            <SectionHeader
              id="contact-title"
              subtitle={subtitle}
              title={title1}
              accent={title2}
              description={<p>{description}</p>}
              tone="orange"
            />
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            aria-label={form.title}
            className="mt-7 space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => {
                const Icon = field.icon;

                return (
                  <div
                    key={field.name}
                    className={`relative ${
                      field.name === "phone"
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <label
                      htmlFor={`contact-${field.name}`}
                      className="sr-only"
                    >
                      {field.placeholder}
                    </label>

                    <Icon
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
                    />

                    <input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      required
                      value={formData[field.name]}
                      onChange={(event) =>
                        setFormData((prev) => ({
                          ...prev,
                          [field.name]: event.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                );
              })}
            </div>

            {/* Message Field */}
            <div className="relative">
              <label
                htmlFor="contact-message"
                className="sr-only"
              >
                {form.fields.message}
              </label>

              <MessageSquare
                size={18}
                className="pointer-events-none absolute left-4 top-4 text-orange-500"
              />

              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                placeholder={form.fields.messagePlaceholder}
                value={formData.message}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    message: event.target.value,
                  }))
                }
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.97 }
              }
              className="group inline-flex min-w-[190px] items-center justify-between gap-6 bg-linear-to-r from-[#b90000] to-[#e50914] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:from-red-700 hover:to-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? form.submitting
                : form.buttonText}

              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </motion.button>

            {status && (
              <p
                role="status"
                className="text-sm text-white/80"
              >
                {status}
              </p>
            )}
          </motion.form>

          {/* Contact Information */}
          <motion.div
            variants={itemVariants}
            className="mt-8 grid gap-5 border-t border-white/15 pt-7 sm:grid-cols-2 xl:grid-cols-3"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="group flex items-start gap-3"
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-500 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="mb-1 text-xs font-medium text-white/50">
                      {item.title}
                    </h3>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="break-words text-sm font-medium text-white transition-colors hover:text-orange-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="whitespace-pre-line text-sm font-medium leading-5 text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </Container>

      {/* Bottom Accent Line */}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-linear-to-r from-red-800 via-orange-500 to-red-800" />
    </section>
  );
}