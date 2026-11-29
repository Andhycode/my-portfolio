"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { NAV_ITEMS, SECTION_IDS } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { openCommandPalette } from "@/lib/command-palette";
import { cn } from "@/lib/cn";
import { IconButton } from "@/components/ui/IconButton";
import logo from "@/public/images/brand/logo-ab.png";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const reduceMotion = useReducedMotion();
  const menuButtonWrapRef = useRef<HTMLDivElement>(null);

  const focusMenuButton = useCallback(() => {
    menuButtonWrapRef.current?.querySelector("button")?.focus();
  }, []);

  const focusDesktopNav = useCallback(() => {
    document
      .querySelector<HTMLAnchorElement>('nav[aria-label="Primary"] a[href="#home"]')
      ?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        focusMenuButton();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const onMediaChange = () => {
      if (mediaQuery.matches) {
        const focusWasInMenu = Boolean(
          document.getElementById("mobile-navigation")?.contains(document.activeElement),
        );

        setIsOpen(false);

        if (focusWasInMenu) {
          focusDesktopNav();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    mediaQuery.addEventListener("change", onMediaChange);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onMediaChange);
    };
  }, [isOpen, focusMenuButton, focusDesktopNav]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-2xl border border-border/80 bg-background/80 px-3 shadow-lg shadow-black/5 backdrop-blur-xl sm:h-16 sm:px-4"
      >
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Andhika Bayuputra — home"
          className="group flex min-h-9 min-w-9 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Image
            src={logo}
            alt=""
            width={32}
            height={32}
            preload
            className="size-8 rounded-lg transition-opacity group-hover:opacity-90"
          />
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block">
            Andhika<span className="text-primary">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-surface text-foreground"
                    : "text-muted hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            aria-keyshortcuts="Control+K Meta+K"
            title="Open command palette (Ctrl/Cmd + K)"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-2.5 text-muted transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-3"
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] lg:block">
              Search
            </span>
            <kbd className="hidden rounded border border-border/80 bg-background/60 px-1.5 py-0.5 font-mono text-[9px] text-muted xl:block">
              Ctrl/⌘ K
            </kbd>
          </button>
          <ThemeToggle />
          <div ref={menuButtonWrapRef} className="md:hidden">
            <IconButton
              label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls={isOpen ? "mobile-navigation" : undefined}
              onClick={() => setIsOpen((open) => !open)}
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={isOpen ? "close" : "open"}
                  initial={
                    reduceMotion ? false : { opacity: 0, rotate: -90 }
                  }
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotate: 90 }
                  }
                  transition={{ duration: reduceMotion ? 0 : 0.15 }}
                  className="flex items-center justify-center"
                >
                  {isOpen ? (
                    <X className="size-4" aria-hidden />
                  ) : (
                    <Menu className="size-4" aria-hidden />
                  )}
                </motion.span>
              </AnimatePresence>
            </IconButton>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: reduceMotion ? 0 : 0.18,
              ease: "easeOut",
            }}
            className="mx-auto mt-3 max-h-[calc(100svh-6rem)] max-w-5xl overflow-y-auto rounded-2xl border border-border bg-background/95 p-3 shadow-2xl shadow-black/10 backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base transition-colors",
                        isActive
                          ? "bg-surface text-foreground"
                          : "text-muted hover:bg-surface/70 hover:text-foreground",
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-muted">
                        {item.index}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
