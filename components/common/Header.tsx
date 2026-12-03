"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Brand from "@/components/common/Brand";
import { useEffect, useRef, useState } from "react";
import { PhoneCall, Menu, X, ArrowUpRight } from "lucide-react";
import Container from "@/components/common/Container";

import { BrandData, HeaderData } from "@/types/template.type";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuTimeline = useRef<gsap.core.Timeline | null>(null);

  const [isOpen, setIsOpen] = useState(false);

  const { navLinks, labels } = HeaderData;
  const { homeUrl, headerLogo } = BrandData;
  const { text: phone, url: phoneUrl } = HeaderData.contactInfo;
  const [activeUrl, setActiveUrl] = useState(homeUrl);

  useEffect(() => {
    const header = headerRef.current;
    const page = header?.parentElement;

    if (!header || !page) return;

    let frame: number | null = null;

    const updateActiveLink = () => {
      frame = null;
      const readingLine = header.offsetHeight + 16;
      let current = homeUrl;
      let closestTop = -Infinity;
      let lastUrl = homeUrl;
      let lastTop = -Infinity;

      for (const { url } of navLinks) {
        if (!url.startsWith("#")) continue;
        const section = document.getElementById(url.slice(1));
        if (!section) continue;

        const { top } = section.getBoundingClientRect();
        if (top >= lastTop) {
          lastTop = top;
          lastUrl = url;
        }
        if (top <= readingLine && top >= closestTop) {
          closestTop = top;
          current = url;
        }
      }

      const atPageEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveUrl(atPageEnd ? lastUrl : current);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(updateActiveLink);
    };

    const updateHeight = () => {
      page.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
      scheduleUpdate();
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    observer.observe(page);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
      page.style.removeProperty("--site-header-height");
    };
  }, [homeUrl, navLinks]);

  // Header scroll animation
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      (context) => {
        const items = context.selector?.("[data-header-entry]");

        if (items?.length) {
          gsap.fromTo(
            items,
            { y: -15, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        const scrollTimeline = gsap.timeline({
          paused: true,
          defaults: {
            duration: 0.4,
            ease: "power3.inOut",
          },
        });

        scrollTimeline
          .to(
            headerRef.current,
            {
              backgroundColor: "#140d09",
              boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
            },
            0
          )
          .to(
            containerRef.current,
            {
              paddingTop: 12,
              paddingBottom: 12,
            },
            0
          )
          .to(
            logoRef.current,
            {
              scale: 0.92,
              transformOrigin: "left center",
            },
            0
          );

        ScrollTrigger.create({
          start: 60,
          end: "max",
          onEnter: () => scrollTimeline.play(),
          onLeaveBack: () => scrollTimeline.reverse(),
        });
      },
      headerRef
    );

    return () => media.revert();
  }, []);

  // Mobile menu GSAP animation
  useEffect(() => {
    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      gsap.set(menuRef.current, {
        right: "-100%",
        visibility: "hidden",
      });

      gsap.set(overlayRef.current, {
        autoAlpha: 0,
      });

      gsap.set("[data-menu-link]", {
        x: 40,
        opacity: 0,
      });

      menuTimeline.current = gsap.timeline({
        paused: true,
        defaults: {
          ease: "power3.inOut",
        },
      });

      menuTimeline.current
        .set(menuRef.current, {
          visibility: "visible",
        })
        .to(
          overlayRef.current,
          {
            autoAlpha: 1,
            duration: 0.35,
          },
          0
        )
        .to(
          menuRef.current,
          {
            right: "0%",
            duration: 0.65,
          },
          0
        )
        .to(
          "[data-menu-link]",
          {
            x: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.45,
            ease: "power3.out",
          },
          0.25
        );

      if (reduceMotion) {
        menuTimeline.current.timeScale(1000);
      }
    }, headerRef);

    return () => {
      context.revert();
      menuTimeline.current = null;
    };
  }, []);

  // Open and close menu
  useEffect(() => {
    if (isOpen) {
      menuTimeline.current?.play();
      closeButtonRef.current?.focus();
    } else {
      menuTimeline.current?.reverse();
    }
  }, [isOpen]);

  // Disable body scroll and handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }

      // Keep keyboard focus inside the open menu
      if (event.key === "Tab") {
        const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex="0"]'
        );

        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const handleResize = () => {
      if (media.matches) {
        setIsOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-[#d18152]/25 bg-[#20130d] text-[#fff4e9]"
    >
      {/* Main Header */}
      <Container
        ref={containerRef}
        className="grid min-h-20 grid-cols-[1fr_auto] items-center gap-x-4 py-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-8"
      >
        {/* Logo */}
        <div ref={logoRef} className="justify-self-start">
          <Brand
            data-header-entry
            href={homeUrl}
            {...headerLogo}
          />
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label={labels.mainNavigation}
          className="hidden lg:block"
        >
          <ul className="flex flex-wrap items-center justify-center gap-x-5 xl:gap-x-7">
            {navLinks.map(({ id, label, url }) => (
              <li key={id} data-header-entry>
                <a
                  href={url}
                  aria-current={activeUrl === url ? "location" : undefined}
                  className="group relative inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.12em] text-white/90 transition-colors duration-300 hover:text-orange-400 aria-[current=location]:text-orange-400"
                >
                  {label}

                  <span className="absolute bottom-1 left-0 h-0.5 w-0 bg-orange-500 transition-all duration-300 group-hover:w-full group-aria-[current=location]:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side Actions */}
        <div
          data-header-entry
          className="flex items-center justify-self-end gap-3"
        >
          {/* Contact Number */}
          <a
            href={phoneUrl}
            aria-label={labels.call.replace("{phone}", phone)}
            className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 p-1.5 transition-colors duration-300 hover:border-orange-500 hover:bg-orange-500 sm:py-2 sm:pl-2 sm:pr-4"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange-500 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-orange-600">
              <PhoneCall
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:rotate-12"
              />
            </span>

            <span className="hidden whitespace-nowrap text-sm font-bold text-white sm:block">
              {phone}
            </span>
          </a>

          {/* Mobile Toggle Button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={labels.openMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(true)}
            className="grid size-11 cursor-pointer place-items-center rounded-md border border-orange-500/30 text-orange-400 transition-colors duration-300 hover:bg-orange-500 hover:text-white lg:hidden"
          >
            <Menu size={25} strokeWidth={1.8} />
          </button>
        </div>
      </Container>

      {/* Dark Overlay */}
      <div
        ref={overlayRef}
        onClick={closeMenu}
        aria-hidden="true"
        className="invisible fixed inset-0 z-60 bg-black/65 opacity-0 backdrop-blur-sm lg:hidden"
      />

      {/* Right Side Mobile Navigation */}
      <div
        ref={menuRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal={isOpen ? true : undefined}
        aria-label={labels.mobileNavigation}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className="invisible fixed top-0 -right-full z-70 flex h-dvh w-full max-w-[380px] flex-col overflow-y-auto border-l border-orange-500/20 bg-[#20130d] shadow-2xl lg:hidden"
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <Brand
            href={homeUrl}
            onClick={closeMenu}
            {...headerLogo}
            sizes="160px"
            imageClassName="w-40"
          />

          <button
            ref={closeButtonRef}
            type="button"
            aria-label={labels.closeMenu}
            onClick={closeMenu}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-orange-500/30 text-orange-400 transition-all duration-300 hover:rotate-90 hover:bg-orange-500 hover:text-white"
          >
            <X size={23} />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <nav
          aria-label={labels.mobileLinks}
          className="flex-1 px-6 py-8"
        >
          <p
            data-menu-link
            className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-orange-500"
          >
            {labels.navigation}
          </p>

          <ul>
            {navLinks.map(({ id, label, url }, index) => (
              <li
                key={id}
                data-menu-link
                className="border-b border-white/10"
              >
                <a
                  href={url}
                  onClick={closeMenu}
                  aria-current={activeUrl === url ? "location" : undefined}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors duration-300 hover:text-orange-400 aria-[current=location]:text-orange-400"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-medium text-orange-500/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-base font-semibold">
                      {label}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-500"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Contact */}
        <div className="border-t border-white/10 px-6 py-7">
          <div data-menu-link>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              {labels.getInTouch}
            </p>

            <a
              href={phoneUrl}
              onClick={closeMenu}
              className="group flex items-center gap-4 rounded-lg border border-orange-500/25 bg-orange-500/10 p-4 transition-colors duration-300 hover:bg-orange-500/20"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-orange-500 text-white">
                <PhoneCall size={21} />
              </span>

              <div>
                <p className="text-xs text-orange-300">
                  {labels.callTeam}
                </p>

                <p className="mt-1 text-base font-bold text-white">
                  {phone}
                </p>
              </div>
            </a>

            <p className="mt-6 text-center text-xs tracking-wider text-white/40">
              {labels.tagline}
            </p>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="h-1 shrink-0 bg-linear-to-r from-red-700 via-orange-500 to-red-700" />
      </div>
    </header>
  );
}
