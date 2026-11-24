"use client";

import { motion } from "framer-motion";
import { Bot, Cloud, MessageSquare } from "lucide-react";
import BentoCardBackground from "@/components/BentoCardBackground";
import OstapechemCase from "@/components/OstapechemCase";
import {
  SiAxios,
  SiGoogletagmanager,
  SiJavascript,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

function StackLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={`text-xs font-semibold ${className}`}>{children}</p>;
}

function StackIcons({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-2">{children}</div>;
}

const iconSize = 20;

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-4 py-24 md:px-8">
      <div className="mb-12">
          <h2 className="font-display text-3xl font-bold text-on-surface md:text-4xl">
            Projetos em <span className="text-primary">Destaque</span>
          </h2>
          <p className="mt-3 max-w-2xl text-on-surface-variant">
            Uma curadoria dos meus trabalhos mais recentes, focados em performance
            e experiência do usuário.
          </p>
      </div>

      <OstapechemCase />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:auto-rows-[320px]">
        {/* Project 1 — Target */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group relative bento-card col-span-1 overflow-hidden rounded-3xl md:col-span-8 md:row-span-2"
        >
          <BentoCardBackground
            src="/images/project-target.jpg"
            alt="Target Mídia Digital"
            sizes="(max-width: 768px) 100vw, 66vw"
            opacity="heavy"
          />
          <div className="absolute bottom-0 z-20 p-6 md:p-8">
            <div className="mb-4 flex flex-wrap gap-2">
              {["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-primary/30 bg-primary/20 px-3 py-1 text-xs font-semibold text-primary"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>
            <StackIcons>
              <SiNextdotjs size={iconSize} color="#ffffff" />
              <SiTailwindcss size={iconSize} color="#38bdf8" />
              <SiTypescript size={iconSize} color="#3178c6" />
            </StackIcons>
            <h3 className="mt-4 font-display text-2xl font-bold text-on-surface">
              Target Mídia Digital Website
            </h3>
            <p className="mt-2 max-w-xl text-sm text-on-surface-variant">
              Reconstrução completa do site institucional da agência com App
              Router, animações Framer Motion e otimização de performance.
            </p>
          </div>
        </motion.article>

        {/* Project 2 — CRM WhatsApp */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="group relative bento-card col-span-1 overflow-hidden rounded-3xl md:col-span-4"
        >
          <BentoCardBackground
            src="/images/project-crm.jpg"
            alt="CRM com Integração WhatsApp"
          />
          <div className="relative z-20 flex h-full flex-col justify-between p-8">
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/20 text-secondary backdrop-blur-sm">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface">
                CRM com Integração WhatsApp
              </h3>
              <p className="mt-3 text-sm text-on-surface-variant">
                Sistema interno de gestão de clientes com integração WhatsApp para
                automação de atendimento.
              </p>
            </div>
            <div className="flex flex-col gap-4">
                <StackLabel className="text-secondary">React + Node.js</StackLabel>
                <StackIcons>
                  <SiReact size={iconSize} color="#61dafb" />
                  <SiNodedotjs size={iconSize} color="#339933" />
                </StackIcons>
            </div>
          </div>
        </motion.article>

        {/* Project 3 — GTM */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="group relative bento-card col-span-1 overflow-hidden rounded-3xl border-primary/10 md:col-span-4"
        >
          <BentoCardBackground
            src="/images/project-gtm.jpg"
            alt="Implementações GTM e Analytics"
          />
          <div className="relative z-20 flex h-full flex-col justify-between p-8">
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary backdrop-blur-sm">
                <SiGoogletagmanager size={24} color="#8AB4F8" />
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface">
                Implementações GTM & Analytics
              </h3>
              <p className="mt-3 text-sm text-on-surface-variant">
                Configuração avançada de tags, triggers e variáveis para
                rastreamento preciso de conversões.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <StackLabel className="text-primary">GTM + JavaScript</StackLabel>
              <StackIcons>
                <SiGoogletagmanager size={iconSize} color="#8AB4F8" />
                <SiJavascript size={iconSize} color="#f7df1e" />
              </StackIcons>
            </div>
          </div>
        </motion.article>

        {/* Project 4 — Landing Pages */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="group relative bento-card col-span-1 overflow-hidden rounded-3xl md:col-span-4"
        >
          <BentoCardBackground
            src="/images/project-landing.jpg"
            alt="Landing Pages de Alta Conversão"
          />
          <div className="relative z-20 flex h-full flex-col justify-end gap-4 p-8">
            <h3 className="font-display text-xl font-bold text-on-surface">
              Landing Pages de Alta Conversão
            </h3>
            <div className="flex flex-col gap-4">
              <StackLabel className="text-on-surface-variant">React + Tailwind</StackLabel>
              <StackIcons>
                <SiReact size={iconSize} color="#61dafb" />
                <SiTailwindcss size={iconSize} color="#38bdf8" />
              </StackIcons>
            </div>
          </div>
        </motion.article>

        {/* Project 5 — APIs */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="group relative bento-card col-span-1 overflow-hidden rounded-3xl md:col-span-4"
        >
          <BentoCardBackground
            src="/images/project-apis.jpg"
            alt="Integrações com APIs Externas"
          />
          <div className="relative z-20 flex h-full flex-col justify-between p-8">
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tertiary/20 text-tertiary backdrop-blur-sm">
                <Cloud className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface">
                Integrações com APIs Externas
              </h3>
              <p className="mt-3 text-sm text-on-surface-variant">
                Conexão com múltiplas APIs REST para automação de processos e
                enriquecimento de dados.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <StackLabel className="text-tertiary">TypeScript + REST</StackLabel>
              <StackIcons>
                <SiTypescript size={iconSize} color="#3178c6" />
                <SiAxios size={iconSize} color="#5A29E4" />
              </StackIcons>
            </div>
          </div>
        </motion.article>

        {/* Project 6 — Agentes de IA & n8n */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.16 }}
          className="group relative bento-card col-span-1 overflow-hidden rounded-3xl border-primary/10 md:col-span-4"
        >
          <BentoCardBackground
            src="/images/project-ai-n8n.jpg"
            alt="Agentes de IA e Automações n8n"
          />
          <div className="relative z-20 flex h-full flex-col justify-between p-8">
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary backdrop-blur-sm">
                <Bot className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface">
                Agentes de IA & Automações n8n
              </h3>
              <p className="mt-3 text-sm text-on-surface-variant">
                Criação de agentes de IA e fluxos de automação com n8n para
                atendimento, integrações e tarefas repetitivas sem intervenção manual.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <StackLabel className="text-primary">n8n + IA</StackLabel>
              <StackIcons>
                <SiN8N size={iconSize} color="#EA4B71" />
                <SiOpenai size={iconSize} color="#412991" />
              </StackIcons>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
