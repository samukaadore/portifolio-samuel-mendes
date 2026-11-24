"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import ImageWithFallback from "@/components/ImageWithFallback";
import {
  INTEGRATION_ENGINEERING,
  INTEGRATION_GROUPS,
  INTEGRATIONS_COUNT,
  type Integration,
  type IntegrationLogo,
  ORDER_FLOW,
  ORDER_INTEGRATIONS,
  OSTAPECHEM,
} from "@/lib/ostapechem";

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
} as const;

function LogoTile({ logo }: { logo: IntegrationLogo }) {
  return (
    <span
      className={`relative flex h-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ${
        "src" in logo && logo.wide ? "w-24" : "w-12"
      }`}
    >
      {"src" in logo ? (
        <Image
          src={logo.src}
          alt=""
          width={96}
          height={96}
          unoptimized
          className={
            logo.fit === "contain"
              ? "h-full w-full object-contain p-1"
              : "h-full w-full object-cover"
          }
        />
      ) : (
        <logo.icon size={28} color={logo.color} aria-hidden />
      )}
    </span>
  );
}

function OrderCard({ item }: { item: Integration }) {
  return (
    <li className="flex flex-col rounded-2xl border border-white/5 bg-surface/80 p-5 transition-colors hover:border-primary/30">
      <div className="flex items-center gap-3">
        <LogoTile logo={item.logo} />
        <h5 className="font-display text-base font-bold text-on-surface">
          {item.name}
        </h5>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-on-surface-variant">
        {item.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {item.tags?.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-secondary/10 px-2.5 py-0.5 text-[11px] font-medium text-secondary"
          >
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function OstapechemCase() {
  return (
    <div className="mb-6">
      <motion.article
        {...reveal}
        className="overflow-hidden rounded-3xl border border-white/5 bg-surface lg:grid lg:grid-cols-12"
      >
        <div className="flex flex-col justify-center p-6 md:p-10 lg:col-span-7">
          <Image
            src="/images/ostapechem-logo.png"
            alt="Logo da OstaPechem"
            width={355}
            height={295}
            className="mb-6 h-28 w-auto self-start"
          />
          <p className="mb-3 text-sm font-semibold text-tertiary">
            Meu cargo: {OSTAPECHEM.role}
          </p>
          <h3 className="font-display text-2xl font-bold text-on-surface md:text-3xl">
            {OSTAPECHEM.name}: {OSTAPECHEM.title}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-on-surface-variant">
            {OSTAPECHEM.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {OSTAPECHEM.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-primary/30 bg-primary/20 px-3 py-1 text-xs font-semibold text-primary"
              >
                {chip}
              </span>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
            {[
              [INTEGRATIONS_COUNT, "integrações"],
              [ORDER_INTEGRATIONS.length, "canais de pedido"],
              [OSTAPECHEM.apps.length, "frentes de produto"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="text-xs text-on-surface-variant md:text-sm">
                  {label}
                </dt>
                <dd className="font-display text-3xl font-bold text-primary">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-72 lg:col-span-5">
          <ImageWithFallback
            src="/images/project-ostapechem.jpg"
            alt="Motoboy da OstaPechem entregando um pedido"
            imageClassName="object-[85%_50%]"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface/20 to-transparent lg:bg-gradient-to-r" />
        </div>
      </motion.article>

      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {OSTAPECHEM.apps.map((app) => (
          <li
            key={app.name}
            className="rounded-2xl border border-white/5 bg-surface/80 p-4"
          >
            <p className="text-sm font-semibold text-on-surface">{app.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
              {app.detail}
            </p>
          </li>
        ))}
      </ul>

      <div id="integrations" className="scroll-mt-24 pt-16">
        <motion.div {...reveal}>
          <h3 className="font-display text-2xl font-bold text-on-surface md:text-3xl">
            {INTEGRATIONS_COUNT}{" "}
            <span className="text-primary">integrações</span> em uma só operação
          </h3>
          <p className="mt-3 max-w-2xl text-on-surface-variant">
            Cada parceiro tem um protocolo, um ritmo e uma forma de autenticar.
            A plataforma recebe todos, trata como um pedido só e devolve o
            andamento para quem enviou.
          </p>
        </motion.div>

        <ol className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-6">
          {ORDER_FLOW.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-primary/10 bg-primary/5 p-5"
            >
              <h4 className="font-display text-sm font-bold text-primary">
                {step.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                {step.detail}
              </p>
              {index < ORDER_FLOW.length - 1 && (
                <>
                  <ArrowRight
                    aria-hidden
                    className="absolute -right-[21px] top-1/2 hidden h-[18px] w-[18px] -translate-y-1/2 text-primary lg:block"
                  />
                  <ArrowDown
                    aria-hidden
                    className="absolute -bottom-[25px] left-1/2 h-[18px] w-[18px] -translate-x-1/2 text-primary lg:hidden"
                  />
                </>
              )}
            </li>
          ))}
        </ol>

        <h4 className="mb-4 mt-12 font-display text-lg font-bold text-on-surface">
          Canais de pedido
        </h4>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER_INTEGRATIONS.map((item) => (
            <OrderCard key={item.name} item={item} />
          ))}
        </ul>

        {INTEGRATION_GROUPS.map((group) => (
          <section key={group.title} className="mt-10">
            <h4 className="mb-4 font-display text-lg font-bold text-on-surface">
              {group.title}
            </h4>
            <ul
              className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                group.items.length % 2 === 0 ? "" : "lg:grid-cols-3"
              }`}
            >
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-4 rounded-2xl border border-white/5 bg-surface/80 p-4 transition-colors hover:border-primary/30"
                >
                  <LogoTile logo={item.logo} />
                  <div>
                    <h5 className="text-sm font-semibold text-on-surface">
                      {item.name}
                    </h5>
                    <p className="mt-0.5 text-xs leading-relaxed text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="mt-12 rounded-3xl border border-secondary/10 bg-secondary/5 p-6 md:p-8">
          <h4 className="flex items-center gap-2 font-display text-lg font-bold text-secondary">
            <ShieldCheck className="h-5 w-5" aria-hidden />
            Como as integrações ficam de pé
          </h4>
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INTEGRATION_ENGINEERING.map((item) => (
              <li key={item.title}>
                <p className="text-sm font-semibold text-on-surface">
                  {item.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="mt-16 font-display text-2xl font-bold text-on-surface">
        Outros projetos
      </h3>
    </div>
  );
}
