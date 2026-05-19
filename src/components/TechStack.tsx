"use client";

import { motion } from "framer-motion";
import { STACK_CATEGORIES } from "@/lib/stacks";

const ICON_SIZE = 28;

export default function TechStack() {
  return (
    <section
      id="stacks"
      className="mx-auto max-w-[1280px] px-4 py-24 md:px-8"
      aria-labelledby="stacks-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2
          id="stacks-heading"
          className="font-display text-3xl font-bold text-on-surface md:text-4xl"
        >
          Stack & <span className="text-primary">Tecnologias</span>
        </h2>
        <p className="mt-3 max-w-2xl text-on-surface-variant">
          Ferramentas e tecnologias que utilizo no dia a dia para construir
          produtos digitais, automações e infraestrutura.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STACK_CATEGORIES.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: categoryIndex * 0.05 }}
            className="rounded-3xl border border-white/5 bg-surface/80 p-5 backdrop-blur-sm"
          >
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-primary">
              {category.title}
            </h3>
            <ul className="flex flex-nowrap items-end justify-start gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {category.items.map((item) => {
                const Icon = item.icon;
                const CustomIcon = item.customIcon;
                return (
                  <li
                    key={item.name}
                    className="group flex shrink-0 flex-col items-center gap-1.5"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 bg-surface-container transition-colors group-hover:border-primary/30 group-hover:bg-primary/5">
                      {Icon ? (
                        <Icon size={ICON_SIZE} color={item.color} aria-hidden />
                      ) : CustomIcon ? (
                        <CustomIcon size={ICON_SIZE} color={item.color} />
                      ) : null}
                    </span>
                    <span className="max-w-[4.5rem] truncate text-center text-[10px] font-medium leading-tight text-on-surface-variant group-hover:text-on-surface">
                      {item.name}
                    </span>
                    {item.level && (
                      <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-primary">
                        {item.level}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
