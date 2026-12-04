import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "../../lib/site";
import TornEdge from "./TornEdge";
import HeroCase from "./HeroCase";
import "./corporate-hero.css";

/* Tres caminos por problema; cada uno lleva a lo que ya existe */
const paths = [
  { label: "Quiero que me encuentren", href: "/diseno-web-costa-rica" },
  { label: "Quiero ordenar pedidos por WhatsApp", href: "/#pedidos-whatsapp" },
  {
    label: "Quiero dejar de hacer tareas a mano",
    href: "/automatizaciones-negocios",
  },
];

export default function CorporateHero() {
  const contact = whatsappUrl("Hola NUVRO, te cuento cómo vendo hoy: ");
  return (
    <section className="craft-hero" aria-labelledby="hero-title">
      <div className="craft-container craft-hero-grid">
        <div className="craft-hero-copy">
          <p className="brand-label">Negocios en Costa Rica</p>
          <h1 id="hero-title">
            Que te encuentren, entiendan qué vendés y sepan cómo comprarte.
          </h1>
          <p className="craft-hero-description">
            Desde Palmares, hacemos webs y ordenamos pedidos y consultas para
            negocios de Costa Rica.
          </p>
          <div className="craft-hero-actions">
            <a
              className="brand-btn brand-btn-primary"
              href={contact}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-location="portada"
            >
              <MessageCircle size={20} strokeWidth={2.2} aria-hidden="true" />
              Contame cómo vendés hoy
            </a>
            <a className="brand-btn brand-btn-ghost" href="#asi-lo-resolvimos">
              Ver un caso real
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <ul className="brand-hero-trust" aria-label="Cómo trabajamos">
            <li>Primera conversación sin costo</li>
            <li>Alcance por escrito antes de empezar</li>
            <li>30 días de soporte al entregar</li>
          </ul>
          <nav className="hero-paths" aria-label="¿Qué querés resolver?">
            <p>¿Qué querés resolver?</p>
            {paths.map((path) => (
              <a key={path.href} href={path.href}>
                {path.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <HeroCase />
      </div>
      <TornEdge fill="#121212" seed={3} className="torn-edge-end" />
    </section>
  );
}
