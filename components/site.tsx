import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, ShoppingBag } from "lucide-react";
import { MobileMenu } from "@/components/mobile-menu";

export const PHONE = "+57 310 410 7859";
export const EMAIL = "servicioalcliente@lacomputienda.net";
export const STORE_URL = "https://tienda.computienda.net";

export function whatsapp(message: string) {
  return `https://wa.me/573104107859?text=${encodeURIComponent(message)}`;
}

export function WhatsAppLink({ children, message, className = "" }: { children: React.ReactNode; message: string; className?: string }) {
  return <a className={className} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow-light" : ""}`}><span aria-hidden="true" />{children}</p>;
}

const NAV = [
  ["Inicio", "#inicio"], ["Nosotros", "#nosotros"], ["Soluciones", "#soluciones"],
  ["Soporte TI", "#soporte"], ["Así trabajamos", "#experiencia"], ["Contacto", "#contacto"],
] as const;

export function Header() {
  return <header className="site-header">
    <div className="container header-inner">
      <a href="#inicio" className="brand" aria-label="Computienda, ir al inicio"><Image src="/computienda-logo.png" width={1912} height={539} alt="Computienda" priority /></a>
      <nav className="desktop-nav" aria-label="Navegación principal">
        {NAV.map(([label,href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <a className="store-link" href={STORE_URL} target="_blank" rel="noopener noreferrer"><ShoppingBag size={15} strokeWidth={2} /> Tienda <ArrowUpRight size={13} /></a>
        <WhatsAppLink className="header-cta" message="Hola, quiero hablar con un asesor sobre tecnología para mi empresa.">Hablar con un asesor <ArrowUpRight size={15} /></WhatsAppLink>
      </div>
      <MobileMenu nav={NAV} storeUrl={STORE_URL} advisorHref={whatsapp("Hola, quiero hablar con un asesor sobre tecnología para mi empresa.")} />
    </div>
  </header>;
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer-top">
      <div className="footer-brand">
        <a href="#inicio" aria-label="Computienda, ir al inicio"><Image src="/computienda-logo.png" width={1912} height={539} alt="Computienda" /></a>
        <p>Tecnología, infraestructura y soporte para que tu empresa siga avanzando.</p>
      </div>
      <div className="footer-col"><strong>Explora</strong><a href="#soluciones">Soluciones</a><a href="#soporte">Soporte TI</a><a href="#experiencia">Así trabajamos</a><a href="#nosotros">Nosotros</a><a href="#contacto">Contacto</a></div>
      <div className="footer-col"><strong>Contacto</strong><WhatsAppLink message="Hola, quiero hablar con Computienda sobre mi empresa.">{PHONE}</WhatsAppLink><span>{EMAIL}</span><span>Cra. 6 #22-35, Pereira</span></div>
      <div className="footer-col"><strong>Tienda online</strong><a href={STORE_URL} target="_blank" rel="noopener noreferrer">Explorar la tienda <ArrowUpRight size={14} /></a><span>Encuentra equipos y productos para tu día a día.</span></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Computienda. Pereira, Colombia.</span><span>Tecnología que acompaña empresas en Colombia, rumbo a Latinoamérica.</span></div>
  </footer>;
}

export function ContactBand() {
  return <section className="contact-band" id="contacto">
    <div className="container contact-band-inner reveal">
      <div><Eyebrow light>EMPECEMOS POR TU EMPRESA</Eyebrow><h2>Hablemos de lo que tu operación necesita.</h2></div>
      <div className="contact-band-actions">
        <WhatsAppLink className="button button-lime" message="Hola, quiero conversar sobre una solución tecnológica para mi empresa.">Hablar por WhatsApp <ArrowUpRight size={18} /></WhatsAppLink>
        <p className="contact-prompt">Cuéntanos qué necesita tu empresa y te ayudamos a definir el siguiente paso.</p>
      </div>
    </div>
    <div className="container contact-band-details reveal">
      <div><Phone size={19} /><span><strong>WhatsApp empresarial</strong><WhatsAppLink message="Hola, quisiera hablar con un asesor empresarial de Computienda.">{PHONE}</WhatsAppLink></span></div>
      <div><Mail size={19} /><span><strong>Correo electrónico</strong><span>{EMAIL}</span></span></div>
      <div><MapPin size={19} /><span><strong>Estamos en Pereira</strong><span>Cra. 6 #22-35, cobertura nacional</span></span></div>
    </div>
  </section>;
}
