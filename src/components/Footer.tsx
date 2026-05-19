import { SITE } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 text-sm text-on-surface-variant md:flex-row md:px-8">
        <p>
          © {year} {SITE.name}. Todos os direitos reservados.
        </p>
        <p className="text-xs">
          Construído com Next.js e Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
