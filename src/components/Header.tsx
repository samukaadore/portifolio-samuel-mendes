"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Layers, Menu, Plug, Terminal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";

const DRAWER_LINKS = [
  { href: "#work", label: "Projects", icon: Briefcase },
  { href: "#integrations", label: "Integrations", icon: Plug },
  { href: "#stacks", label: "Stacks", icon: Layers },
] as const;

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const handleNavClick = () => setDrawerOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 md:px-8">
          <Link
            href="#about"
            className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-primary"
          >
            <Terminal className="h-5 w-5" aria-hidden />
            PORTFOLIO
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-on-surface-variant transition-colors hover:text-on-surface"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            className="rounded-lg p-2 text-on-surface md:hidden"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 md:hidden"
              onClick={() => setDrawerOpen(false)}
              aria-hidden
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[min(320px,85vw)] flex-col bg-surface-container p-6 shadow-2xl md:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-lg font-extrabold text-primary">
                  MENU
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-lg p-2 text-on-surface-variant hover:text-on-surface"
                  aria-label="Fechar menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {DRAWER_LINKS.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={handleNavClick}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-on-surface transition-colors hover:bg-white/5"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    {label}
                  </Link>
                ))}
                <Link
                  href="#contact"
                  onClick={handleNavClick}
                  className="mt-4 flex items-center justify-center rounded-full border border-primary py-3 font-semibold text-primary"
                >
                  Contact
                </Link>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
