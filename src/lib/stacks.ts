import type { ComponentType } from "react";
import type { IconType } from "react-icons";
import { VscVscode } from "react-icons/vsc";
import ContextApiIcon from "@/components/icons/ContextApiIcon";
import CoolifyIcon from "@/components/icons/CoolifyIcon";
import CursorIcon from "@/components/icons/CursorIcon";
import EasypanelIcon from "@/components/icons/EasypanelIcon";
import VpsIcon from "@/components/icons/VpsIcon";
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMikrotik,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPfsense,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiUbiquiti,
} from "react-icons/si";
import {
  TbBrandAdobeAfterEffect,
  TbBrandAdobeIllustrator,
  TbBrandAdobePhotoshop,
  TbBrandAdobePremier,
} from "react-icons/tb";

export type StackItem = {
  name: string;
  color: string;
  level?: string;
  icon?: IconType;
  customIcon?: ComponentType<{ size?: number; color?: string }>;
};

export type StackCategory = {
  title: string;
  items: StackItem[];
};

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "Linguagens",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    title: "Front-end",
    items: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    title: "Back-end",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express", icon: SiExpress, color: "#FFFFFF" },
      { name: "n8n", icon: SiN8N, color: "#EA4B71" },
    ],
  },
  {
    title: "Banco de Dados",
    items: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    title: "ORM",
    items: [{ name: "Prisma", icon: SiPrisma, color: "#2AD1C9" }],
  },
  {
    title: "Gerenciamento de Estado",
    items: [
      { name: "Context API", customIcon: ContextApiIcon, color: "#61DAFB" },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
    ],
  },
  {
    title: "Versionamento",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
  },
  {
    title: "Código",
    items: [
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "Cursor", customIcon: CursorIcon, color: "#FFFFFF" },
    ],
  },
  {
    title: "Design",
    items: [{ name: "Figma", icon: SiFigma, color: "#F24E1E" }],
  },
  {
    title: "Infra & Deploy",
    items: [
      { name: "VPS", customIcon: VpsIcon, color: "#89ceff" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Easypanel", customIcon: EasypanelIcon, color: "#12CD87" },
      { name: "Coolify", customIcon: CoolifyIcon, color: "#9333EA" },
    ],
  },
  {
    title: "Firewall",
    items: [
      { name: "MikroTik", icon: SiMikrotik, color: "#E52E2E" },
      { name: "pfSense", icon: SiPfsense, color: "#EF6B0B" },
      { name: "Ubiquiti", icon: SiUbiquiti, color: "#0559C9" },
    ],
  },
  {
    title: "Pacote Adobe",
    items: [
      { name: "PS", icon: TbBrandAdobePhotoshop, color: "#31A8FF" },
      { name: "AI", icon: TbBrandAdobeIllustrator, color: "#FF9A00" },
      { name: "PR", icon: TbBrandAdobePremier, color: "#9999FF" },
      { name: "AE", icon: TbBrandAdobeAfterEffect, color: "#9999FF" },
    ],
  },
];
