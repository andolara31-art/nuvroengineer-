import { ArrowUpRight, MessageCircle } from "lucide-react";
import {
  BUSINESS_WHATSAPP,
  BUSINESS_WHATSAPP_DISPLAY,
  whatsappUrl,
} from "../../lib/site";
import TornEdge from "./TornEdge";
import "./site-footer.css";

const INSTAGRAM_HANDLE = "@nuvroengineer";
const INSTAGRAM_URL = "https://www.instagram.com/nuvroengineer/";

const groups = [
  {
    title: "Servicios",
    links: [
      ["/diseno-web-costa-rica", "Páginas web"],
      ["/videos-publicidad-negocios", "Videos con IA"],
      ["/menu-qr-restaurantes", "Menú QR"],
      ["/tiendas-online-shopify", "Tiendas en línea"],
      ["/automatizaciones-negocios", "Automatizaciones"],
      ["/resenas-google-qr-nfc", "Reseñas en Google"],
      ["/ia-para-negocios", "IA para negocios"],
    ],
  },
  {
    title: "NUVRO",
    links: [
      ["/#trabajos", "Trabajos"],
      ["/casos/kiss-by-may", "Caso kiss by may"],
      ["/#paquetes", "Paquetes"],
      ["/#proceso", "Cómo trabajamos"],
      ["/sobre-nuvro", "Sobre NUVRO"],
      ["/guias/ia-y-automatizacion-para-pymes", "Guía de IA para pymes"],
      ["/politicas-de-servicio", "Políticas de servicio"],
    ],
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="n-footer">
      <TornEdge fill="#2046F0" seed={41} />
      <div className="n-wrap">
        <div className="n-footer-cta">
          <div>
            <p className="n-note">escribinos, respondemos todo el día</p>
            <p className="n-footer-title">¿Cómo vendés hoy? Contanos.</p>
          </div>
          <a
            className="n-btn n-btn-light"
            href={whatsappUrl("Hola NUVRO, te cuento cómo vendo hoy: ")}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location="pie"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Escribinos por WhatsApp
          </a>
        </div>

        <div className="n-footer-grid">
          <div className="n-footer-about">
            <a className="n-footer-brand" href="/">
              NUVRO ENGINEER
            </a>
            <p>
              Webs, contenido para redes, catálogos y automatizaciones para
              negocios de Costa Rica. Desde Palmares.
            </p>
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
          <div className="n-footer-contact">
            <h2>Contacto</h2>
            <a href={`tel:+${BUSINESS_WHATSAPP}`}>{BUSINESS_WHATSAPP_DISPLAY}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram {INSTAGRAM_HANDLE}{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <p>WhatsApp: todo el día</p>
            <p>Visitas: jueves a sábado</p>
            <p>Palmares, Alajuela · todo Costa Rica</p>
          </div>
        </div>

        <div className="n-footer-bottom">
          <span>© 2026 NUVRO ENGINEER · Costa Rica</span>
          <div>
            <a href="/privacidad">Privacidad</a>
            <a href="/politicas-de-servicio">Políticas</a>
            <a href="/#contacto">Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
