"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { SITE } from "@/lib/constants";

export default function Contact() {
  const whatsappUrl = `https://wa.me/${SITE.whatsapp}`;

  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-4 py-24 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-[2rem] border border-white/5 bg-surface-container p-8 md:p-12"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-on-surface md:text-4xl">
              Vamos <span className="text-primary">conversar?</span>
            </h2>
            <p className="mt-4 text-on-surface-variant">
              Estou aberto a novos projetos, parcerias e oportunidades. Entre em
              contato pelo canal de sua preferência.
            </p>
          </div>

          <ul className="space-y-4">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-surface p-4 transition-colors hover:border-primary/30"
              >
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-sm text-on-surface">{SITE.email}</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-surface p-4 transition-colors hover:border-primary/30"
              >
                <Phone className="h-5 w-5 text-secondary" />
                <span className="text-sm text-on-surface">{SITE.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-surface p-4 transition-colors hover:border-primary/30"
              >
                <MessageCircle className="h-5 w-5 text-tertiary" />
                <span className="text-sm text-on-surface">WhatsApp</span>
              </a>
            </li>
            <li className="flex gap-4 pt-2">
              <a
                href={`https://github.com/${SITE.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-on-surface-variant transition-colors hover:border-primary/30 hover:text-primary"
                aria-label="GitHub"
              >
                <SiGithub className="h-5 w-5" />
              </a>
              <a
                href={`https://www.linkedin.com/in/${SITE.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-on-surface-variant transition-colors hover:border-primary/30 hover:text-primary"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
            </li>
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
