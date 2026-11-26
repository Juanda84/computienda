import { ArrowDown, ArrowRight, ArrowUpRight, Cable, Headphones, Laptop2 } from "lucide-react";
import { ContactBand, Eyebrow, WhatsAppLink } from "@/components/site";

const partners: { name: string; logo?: string }[] = [
  { name: "Fortinet", logo: "/logos/fortinet.svg" },
  { name: "Sophos", logo: "/logos/sophos.svg" },
  { name: "Acronis", logo: "/logos/acronis.svg" },
  { name: "Veeam" },
  { name: "WithSecure" },
  { name: "Microsoft", logo: "/logos/microsoft.svg" },
];

// [nombre, logo, altura en px]: la altura iguala el peso visual según la proporción de cada logo.
const clients: [string, string, number][] = [
  ["Alcaldía Mayor de Tunja", "/clients/tunja.webp", 53],
  ["SENA", "/clients/sena.png", 64],
  ["Universidad Tecnológica de Pereira", "/clients/utp.png", 62],
  ["Universidad Católica de Pereira", "/clients/universidad-catolica-pereira.webp", 48],
  ["Universidad del Tolima", "/clients/universidad-tolima.png", 64],
  ["Universidad de Ibagué", "/clients/universidad-ibague.png", 52],
  ["Universidad del Quindío", "/clients/universidad-quindio.png", 64],
  ["Universidad de Manizales", "/clients/universidad-manizales.jpg", 64],
  ["Comfamiliar Risaralda", "/clients/comfamiliar-risaralda.jpg", 41],
  ["CARDER", "/clients/carder.png", 64],
  ["Contraloría General del Risaralda", "/clients/contraloria-risaralda.png", 58],
  ["Municipio de Dosquebradas", "/clients/dosquebradas.png", 64],
  ["Departamento del Chocó", "/clients/departamento-choco.jpg", 64],
  ["Valvoline", "/clients/valvoline.png", 62],
  ["Tecnodiesel", "/clients/tecnodiesel.png", 35],
  ["Metales y Maderas", "/clients/metales-maderas.png", 64],
  ["Cedicaf", "/clients/cedicaf.png", 56],
  ["Clínica de Fracturas", "/clients/clinica-fracturas.webp", 51],
  ["Gimnasio Pereira", "/clients/gimnasio-pereira.png", 72],
  ["Liceo Francés de Pereira", "/clients/liceo-frances-pereira.jpg", 52],
  ["Colegio Católico Baltasar Álvarez Restrepo", "/clients/colegio-catolico-baltasar.jpg", 48],
];

export default function Home() {
  return <main className="new-home">
    <section className="immersive-hero" id="inicio" aria-labelledby="home-title">
      <div className="hero-depth" aria-hidden="true">
        <div className="hero-sculpture" />
        <div className="hero-horizon" />
        <div className="hero-sheen" />
      </div>
      <div className="container immersive-stage">
        <div className="immersive-copy">
          <Eyebrow light>SOLUCIONES EMPRESARIALES / COLOMBIA</Eyebrow>
          <h1 id="home-title">
            <span className="hero-line"><span>La tecnología</span></span>
            <span className="hero-line"><span>que mueve</span></span>
            <span className="hero-line hero-line-accent"><span>tu empresa.</span></span>
          </h1>
          <p>Equipos, infraestructura y soporte especializado para que cada parte de tu operación siga avanzando.</p>
          <div className="immersive-actions">
            <WhatsAppLink className="button button-lime button-large" message="Hola, quisiera solicitar un diagnóstico tecnológico para mi empresa.">Hablemos de tu empresa <ArrowUpRight size={19} /></WhatsAppLink>
            <a className="round-link" href="#soluciones"><ArrowDown size={23} /><span>Explorar soluciones</span></a>
          </div>
        </div>
        <div className="hero-side-note" aria-hidden="true"><span className="pulse-line" /><span>TECNOLOGÍA QUE RESPONDE<br />A TU OPERACIÓN</span></div>
        <div className="hero-ground">
          <a href="#nosotros" className="hero-scroll-link"><span className="scroll-ring"><ArrowDown size={18} /></span><span>Desliza para explorar</span></a>
          <span className="hero-coordinates">DESDE PEREIRA PARA COLOMBIA <i /> RUMBO A LATINOAMÉRICA</span>
        </div>
      </div>
    </section>

    <div className="partner-rail" aria-label="Somos partners de Fortinet, Sophos, Acronis, Veeam Backup, WithSecure y Microsoft">
      <span className="partner-rail-title">Somos partners de</span>
      <div className="partner-marquee" aria-hidden="true">
        <div className="partner-flow">
          {[0,1].map(copy => <div className="partner-set" key={copy}>
            {partners.map(p => <span className="partner-item" key={p.name}>
              {p.logo
                ? <img src={p.logo} alt={p.name} className="partner-logo" />
                : <span className={`partner-wordmark partner-wordmark-${p.name.toLowerCase()}`}>{p.name === "WithSecure" ? <>With<b>Secure</b></> : p.name}</span>}
            </span>)}
          </div>)}
        </div>
      </div>
    </div>

    <section className="company-bridge" id="nosotros" aria-labelledby="company-title">
      <div className="container company-layout">
        <div className="company-copy reveal">
          <Eyebrow>COMPUTIENDA / COLOMBIA</Eyebrow>
          <h2 id="company-title">Un aliado para <span>toda tu operación.</span></h2>
          <p>Te ayudamos a elegir, conectar y mantener la tecnología de tu empresa. Con criterio técnico, atención cercana y acompañamiento después de la entrega. Operamos desde Pereira para toda Colombia, con la mirada puesta en Latinoamérica.</p>
          <div className="company-experience"><strong>20<span>+</span></strong><span>años acompañando empresas,<br />del Eje Cafetero a toda Colombia.</span></div>
        </div>
        <div className="company-connections reveal" aria-label="Explora nuestras soluciones">
          <a href="#equipos"><span className="connection-icon"><Laptop2 size={25} strokeWidth={1.6} /></span><span><strong>Equipar</strong><span>La tecnología adecuada para cada equipo.</span></span><ArrowDown size={19} /></a>
          <a href="#infraestructura"><span className="connection-icon"><Cable size={25} strokeWidth={1.6} /></span><span><strong>Conectar</strong><span>Infraestructura que sostiene tu operación.</span></span><ArrowDown size={19} /></a>
          <a href="#soporte"><span className="connection-icon"><Headphones size={25} strokeWidth={1.6} /></span><span><strong>Acompañar</strong><span>Personas que responden cuando las necesitas.</span></span><ArrowDown size={19} /></a>
        </div>
      </div>
    </section>

    <section className="story-section" id="soluciones">
      <div className="container story-intro reveal">
        <Eyebrow light>UN ECOSISTEMA / TRES FRENTES</Eyebrow>
        <div><h2>Una sola conversación.<br /><em>Todo un ecosistema.</em></h2><p>La solución cambia según tu negocio. El criterio para construirla siempre empieza por escucharte.</p></div>
      </div>
      <div className="container story-stack">
        <span className="section-anchor" id="equipos" aria-hidden="true" />
        <article className="story-card story-card-one">
          <div className="story-card-copy">
            <span className="story-number">01 / EQUIPOS</span>
            <Laptop2 size={31} strokeWidth={1.5} className="story-symbol" />
            <h3>El equipo correcto cambia la forma de trabajar.</h3>
            <p>Computadores, portátiles, servidores, impresión y renting elegidos para el uso real de tu empresa.</p>
            <WhatsAppLink message="Hola, quiero asesoría para adquirir o renovar equipos empresariales." className="story-action">Cotizar equipos <ArrowUpRight size={20} /></WhatsAppLink>
          </div>
          <div className="story-picture story-picture-one" role="img" aria-label="Profesionales trabajando con equipos empresariales"><span>TECNOLOGÍA HECHA PARA TU EQUIPO</span></div>
        </article>
        <span className="section-anchor" id="infraestructura" aria-hidden="true" />
        <article className="story-card story-card-two">
          <div className="story-card-copy">
            <span className="story-number">02 / INFRAESTRUCTURA</span>
            <Cable size={31} strokeWidth={1.5} className="story-symbol" />
            <h3>Lo invisible también sostiene tu operación.</h3>
            <p>Redes, conectividad y respaldo eléctrico. Seguridad, licenciamiento y backup para cuidar tu información y mantener conectada tu empresa. Somos partners de las marcas líderes del sector.</p>
            <WhatsAppLink message="Hola, necesito asesoría en infraestructura, redes o seguridad para mi empresa." className="story-action">Consultar infraestructura <ArrowUpRight size={20} /></WhatsAppLink>
          </div>
          <div className="network-scene" aria-label="Partners de Fortinet, Sophos, Acronis, WithSecure, Microsoft y Veeam">
            <span className="network-circle circle-one" /><span className="network-circle circle-two" /><span className="network-circle circle-three" />
            <span className="network-label">Partners oficiales</span>
            <span className="network-core"><img src="/favicon.png" alt="Computienda" className="core-logo" /></span>
            <span className="network-node node-one"><img src="/logos/fortinet.svg" alt="Fortinet" className="node-logo" /><span className="node-tag">Firewall</span></span>
            <span className="network-node node-two"><span className="node-wordmark">With<b>Secure</b></span><span className="node-tag">Endpoints</span></span>
            <span className="network-node node-three"><img src="/logos/acronis.svg" alt="Acronis" className="node-logo" /><span className="node-tag">Ciberprotección</span></span>
            <span className="network-node node-four"><img src="/logos/microsoft.svg" alt="Microsoft" className="node-logo" /><span className="node-tag">Licenciamiento</span></span>
            <span className="network-node node-five"><img src="/logos/veeam.svg" alt="Veeam" className="node-logo node-logo-mark" /><span className="node-tag">Veeam Backup</span></span>
            <span className="network-node node-six"><img src="/logos/sophos.svg" alt="Sophos" className="node-logo" /><span className="node-tag">Endpoint XDR</span></span>
          </div>
        </article>
        <article className="story-card story-card-three">
          <div className="story-card-copy">
            <span className="story-number">03 / SOPORTE</span>
            <Headphones size={31} strokeWidth={1.5} className="story-symbol" />
            <h3>Detrás de cada solución, hay alguien que responde.</h3>
            <p>Soporte remoto, atención en sitio y mantenimiento con especialistas que conocen tu contexto.</p>
            <a href="#soporte" className="story-action">Conocer el soporte TI <ArrowDown size={20} /></a>
          </div>
          <div className="story-picture story-picture-three" role="img" aria-label="Especialista prestando soporte a una persona en una oficina"><span>PERSONAS, NO RESPUESTAS AUTOMÁTICAS</span></div>
        </article>
      </div>
    </section>

    <section className="human-section" id="soporte">
      <div className="container human-layout">
        <div className="human-copy reveal">
          <Eyebrow>SOPORTE CON NOMBRE PROPIO</Eyebrow>
          <h2>La tecnología puede ser compleja. <em>Hablar con nosotros no.</em></h2>
          <p>Cuando aparece una duda o una falla, necesitas claridad. Conversas con un especialista, entendemos qué ocurre y definimos contigo el siguiente paso.</p>
          <div className="support-options">
            <div><strong>Asistencia remota</strong><span>Diagnóstico y orientación a distancia.</span></div>
            <div><strong>Atención en sitio</strong><span>Intervención presencial en equipos y redes.</span></div>
            <div><strong>Mantenimiento</strong><span>Revisiones para prevenir fallas.</span></div>
          </div>
          <WhatsAppLink message="Hola, necesito soporte TI para mi empresa." className="text-link">Hablar con soporte <ArrowUpRight size={18} /></WhatsAppLink>
        </div>
        <div className="human-visual" data-float>
          <div className="human-photo" role="img" aria-label="Especialista acompañando a una profesional con su equipo" />
          <div className="human-chip human-chip-top"><span className="chip-orbit" /> Atención en sitio</div>
          <div className="human-chip human-chip-bottom"><span className="chip-orbit" /> Soporte remoto</div>
        </div>
      </div>
    </section>

    <section className="journey-section" id="experiencia">
      <div className="container journey-grid">
        <div className="journey-sticky reveal"><Eyebrow light>DE PRINCIPIO A FIN</Eyebrow><h2>Una ruta clara para <span>avanzar.</span></h2><p>Las buenas decisiones tecnológicas nacen de entender el problema y siguen vivas después de la implementación.</p></div>
        <div className="journey-steps">
          {[
            ["01","Entender","Escuchamos tu operación y encontramos lo que realmente necesita cambiar."],
            ["02","Diseñar","Unimos equipos y servicios en una propuesta con sentido para tu empresa."],
            ["03","Implementar","Ponemos la solución en marcha y acompañamos a tu equipo en el proceso."],
            ["04","Acompañar","Seguimos presentes para cuidar el funcionamiento de la tecnología."],
          ].map(([n,title,copy]) => <div className="journey-step reveal" key={n}><span className="journey-n">{n}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowRight size={20} /></div>)}
        </div>
      </div>
    </section>
    <section className="clients-band" aria-labelledby="clients-title">
      <div className="container clients-head reveal">
        <Eyebrow>CONFÍAN EN NOSOTROS</Eyebrow>
        <h2 id="clients-title">Empresas que han <span>confiado en nosotros.</span></h2>
        <p>Entidades, instituciones y empresas que respaldan nuestro trabajo en Colombia.</p>
      </div>
      <div className="clients-marquee" aria-label="Logotipos de clientes de Computienda">
        <div className="clients-flow">
          {[0,1].map(copy => <div className="clients-set" key={copy} aria-hidden={copy === 1}>
            {clients.map(([name,logo,h]) => <span className="client-item" key={name + copy}>
              <img src={logo} alt={copy === 0 ? name : ""} className="client-logo" loading="lazy" style={{ "--h": h } as React.CSSProperties} />
            </span>)}
          </div>)}
        </div>
      </div>
    </section>
    <ContactBand />
  </main>;
}
