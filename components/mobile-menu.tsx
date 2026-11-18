"use client";

import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useRef } from "react";

export function MobileMenu({ nav, storeUrl, advisorHref }: { nav: readonly (readonly [string, string])[]; storeUrl: string; advisorHref: string }) {
  const details = useRef<HTMLDetailsElement>(null);
  const close = () => details.current?.removeAttribute("open");
  return <details ref={details} className="mobile-menu">
    <summary aria-label="Abrir menú"><span /><span /><span /></summary>
    <nav aria-label="Navegación móvil">
      {nav.map(([label,href]) => <a onClick={close} key={href} href={href}>{label}</a>)}
      <a className="mobile-store-link" href={storeUrl} target="_blank" rel="noopener noreferrer" onClick={close}><span><ShoppingBag size={17} strokeWidth={2} /> Tienda</span> <ArrowUpRight size={16} /></a>
      <a className="mobile-menu-cta" href={advisorHref} target="_blank" rel="noopener noreferrer" onClick={close}>Hablar con un asesor <ArrowUpRight size={16} /></a>
    </nav>
  </details>;
}
