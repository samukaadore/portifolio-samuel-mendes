"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import ImageWithFallback from "@/components/ImageWithFallback";
import Terminal from "@/components/Terminal";
import { HERO_BIO, SITE } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 pb-20 pt-28 md:grid-cols-12 md:gap-8 md:px-8 md:pt-32 lg:pt-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="md:col-span-7"
      >
        <h1 className="font-display text-4xl font-extrabold leading-tight text-on-surface md:text-5xl lg:text-6xl">
          Olá, eu sou{" "}
          <span className="gradient-text">{SITE.name}</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant">
          {HERO_BIO.before}
          <strong className="text-on-surface">{SITE.education}</strong>
          {HERO_BIO.after}
        </p>

        <motion.div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="#work"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-[#1a1033] transition-shadow hover:shadow-[0_0_32px_rgba(208,188,255,0.45)]"
          >
            Ver Projetos
            <ArrowDown className="h-4 w-4 rotate-[-90deg]" />
          </Link>
          <a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-xl border border-white/10 px-6 py-3 font-semibold text-on-surface transition-colors hover:bg-white/5"
          >
            Meu Currículo
          </a>
        </motion.div>

        <Terminal />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative md:col-span-5"
      >
        <motion.div className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
        <motion.div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-secondary/25 blur-3xl" />

        <motion.div className="group relative aspect-square overflow-hidden rounded-[2.5rem] border-4 border-surface-variant shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <ImageWithFallback
            src="/images/samuel-mendes.jpg"
            alt={SITE.name}
            imageClassName="object-top grayscale transition-all duration-700 group-hover:grayscale-0"
            sizes="(max-width: 768px) 100vw, 40vw"
            priority
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
