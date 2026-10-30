"use client";

import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function MobileMenu({ nav, storeUrl, advisorHref }: { nav: readonly (readonly [string, string])[]; storeUrl: string; advisorHref: string }) {
  const pathname = usePathname();
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => { details.current?.removeAttribute("open"); }, [pathname]);
  const close = () => details.current?.removeAttribute("open");
  return <details ref={details} className="mobile-menu">
    <summary aria-label="Abrir menú"><span /><span /><span /></summary>
    <nav aria-label="Navegación móvil">
      {nav.map(([label,href]) => <a onClick={close} key={href} href={href}>{label}</a>)}
      <a href={storeUrl} target="_blank" rel="noopener noreferrer" onClick={close}>Tienda online <ArrowUpRight size={16} /></a>
      <a className="mobile-menu-cta" href={advisorHref} target="_blank" rel="noopener noreferrer" onClick={close}>Hablar con un asesor <ArrowUpRight size={16} /></a>
    </nav>
  </details>;
}
