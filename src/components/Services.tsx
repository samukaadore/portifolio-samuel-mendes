"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const accentMap = {
  primary: {
    card: "border-primary/10 bg-primary/5",
    dot: "bg-primary",
    title: "text-primary",
  },
  secondary: {
    card: "border-secondary/10 bg-secondary/5",
    dot: "bg-secondary",
    title: "text-secondary",
  },
  tertiary: {
    card: "border-tertiary/10 bg-tertiary/5",
    dot: "bg-tertiary",
    title: "text-tertiary",
  },
} as const;

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1280px] px-4 py-24 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center md:text-left"
      >
        <h2 className="font-display text-3xl font-bold text-on-surface md:text-4xl">
          <span className="text-primary">Serviços</span> que ofereço
        </h2>
        <p className="mt-3 max-w-2xl text-on-surface-variant">
          Soluções digitais sob medida para agências, startups e empresas que
          buscam presença online de alto impacto.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {SERVICES.map((service, index) => {
          const accent = accentMap[service.accent];
          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`rounded-3xl border p-8 ${accent.card}`}
            >
              <span className={`mb-4 inline-block h-2 w-2 rounded-full ${accent.dot}`} />
              <h3 className={`font-display text-xl font-bold ${accent.title}`}>
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                {service.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
