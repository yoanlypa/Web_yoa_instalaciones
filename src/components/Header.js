"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { T } from "@/components/PrePaintText";

const enNav = translations.en.nav;

export default function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  // El menú del móvil también se cierra con Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const navLinks = [
    { href: "/#trabajos", label: t.nav.trabajos, en: enNav.trabajos },
    { href: "/#servicios", label: t.nav.servicios, en: enNav.servicios },
    { href: "/webs-para-negocios", label: t.nav.digital, en: enNav.digital },
    { href: "/#resenas", label: t.nav.resenas, en: enNav.resenas },
    { href: "/#sobre-mi", label: t.nav.sobreMi, en: enNav.sobreMi },
    { href: "/#contacto", label: t.nav.contacto, en: enNav.contacto },
  ];

  return (
    <>
    <a
      href="#contenido"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-stone-950"
    >
      {t.nav.skip}
    </a>
    <header className="sticky top-0 z-40 border-b border-white/10 bg-stone-950/90 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="shrink-0" aria-label={`${siteConfig.businessName} — ${t.nav.home}`}>
          <Image src="/logo-claro.svg" alt={siteConfig.businessName} width={89} height={48} loading="eager" className="h-12 w-auto sm:h-14" />
        </Link>

        <nav aria-label={t.nav.main} className="hidden gap-7 text-sm font-medium text-stone-300 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-brand-400">
              <T en={link.en}>{link.label}</T>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href={whatsappLink(t.hero.whatsappMessageInfo(siteConfig.businessName))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-stone-950 shadow-sm transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={t.nav.menu}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 lg:hidden"
          >
            <span className={`h-0.5 w-4 bg-white transition-transform ${open ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-4 bg-white transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-movil" aria-label={t.nav.menu} className="border-t border-white/10 px-5 pb-5 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-base font-medium text-stone-200 hover:text-brand-400"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
    </>
  );
}
