import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, MessageCircle, RefreshCw } from "lucide-react";
import {
  workMenus,
  workSites,
  workVideos,
  type WorkSite,
} from "../../content/works";
import { kissByMay } from "../../content/cases";
import { whatsappUrl } from "../../lib/site";
import { VideoCard } from "./WorkMedia";
import DeferredImg from "./DeferredImg";
import { FlowApp, MenuApp, WebsiteApp } from "./DemoApps";
import "./works.css";

/*
  Trabajos: todo a la vista, sin pestañas. Primero el caso de cliente
  (marca, catálogo y contenido), después videos, webs, menús y demos.
  Cada bloque dice qué es: cliente, propuesta de diseño o ejemplo ficticio.
*/
const jumps = [
  ["#trabajos-marca", "Marca y catálogos"],
  ["#trabajos-videos", "Videos y redes"],
  ["#trabajos-webs", "Páginas web"],
  ["#trabajos-menus", "Menús QR"],
  ["#demostraciones", "Probalo vos"],
] as const;

const demos = [
  {
    id: "menu",
    label: "Menú digital",
    App: MenuApp,
    href: "/menu-qr-restaurantes",
    link: "Conocé el menú QR",
  },
  {
    id: "web",
    label: "Página comercial",
    App: WebsiteApp,
    href: "/diseno-web-costa-rica",
    link: "Conocé el diseño web",
  },
  {
    id: "flow",
    label: "Seguimiento",
    App: FlowApp,
    href: "/automatizaciones-negocios",
    link: "Conocé las automatizaciones",
  },
] as const;

const caseImage = (name: string) => ({
  src: `/trabajos/kiss-by-may/${name}-600.webp`,
});

/* Una demostración a la vez, para que no se haga eterno en el celular */
function Playground() {
  const [demo, setDemo] = useState<(typeof demos)[number]["id"]>("menu");
  const current = demos.find((item) => item.id === demo)!;
  const App = current.App;
  return (
    <div className="n-play-area">
      <div
        className="n-segment"
        role="group"
        aria-label="Elegí una demostración"
      >
        {demos.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={demo === item.id}
            onClick={() => setDemo(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="n-play-stage" key={demo}>
        <App />
        <a className="n-link" href={current.href}>
          {current.link} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function SiteCard({
  site,
  headingLevel = 4,
}: {
  site: WorkSite;
  headingLevel?: 3 | 4;
}) {
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const [showSection, setShowSection] = useState(false);
  const base = site.top && !showSection ? site.top : site.section;
  const picture = (
    <DeferredImg
      src={`${base}-480.webp`}
      srcSet={`${base}-480.webp 480w, ${base}.webp 780w`}
      width={780}
      height={1688}
      sizes="(max-width: 600px) 62vw, 260px"
      alt={`Captura en celular de ${site.name}${showSection ? ", otra sección" : ""}`}
    />
  );
  return (
    <article className="n-work n-work-site">
      <span className="n-tag">Propuesta de diseño · {site.sector}</span>
      <Heading>{site.name}</Heading>
      {site.top ? (
        <button
          type="button"
          className="n-shot"
          aria-pressed={showSection}
          aria-label={`Ver otra sección de ${site.name}`}
          onClick={() => setShowSection((value) => !value)}
        >
          {picture}
          <span className="n-shot-flip" aria-hidden="true">
            <RefreshCw size={13} strokeWidth={2.6} />
            {showSection ? "Ver inicio" : "Otra sección"}
          </span>
        </button>
      ) : (
        <div className="n-shot">{picture}</div>
      )}
      <a
        className="n-work-live"
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics-event="ver_en_vivo"
        data-analytics-site={site.id}
        aria-label={`Ver ${site.name} en vivo (abre en otra pestaña)`}
      >
        Ver en vivo <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </article>
  );
}

export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="n-row" role="group" aria-label={label}>
      {children}
    </div>
  );
}

function Block({
  id,
  title,
  accent,
  lead,
  note,
  children,
}: {
  id: string;
  title: string;
  accent: string;
  lead: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <div className="n-block" id={id}>
      <div className="n-block-head">
        <h3 className="n-h3">
          {title} <span className="b">{accent}</span>
        </h3>
        <p>{lead}</p>
      </div>
      {children}
      {note && <p className="n-honest">{note}</p>}
    </div>
  );
}

export default function WorksSection() {
  const [playOpen, setPlayOpen] = useState(false);

  // Los enlaces a /#demostraciones abren las demos directamente.
  useEffect(() => {
    const open = () => {
      if (window.location.hash === "#demostraciones") setPlayOpen(true);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <section
      className="n-section n-works"
      id="trabajos"
      aria-labelledby="works-title"
    >
      <div className="n-wrap">
        <div className="n-section-head">
          <div>
            <p className="n-kicker">Trabajos</p>
            <h2 id="works-title">
              Mirá lo que hacemos <span className="b">antes de escribirnos.</span>
            </h2>
          </div>
        </div>

        <nav className="n-chips" aria-label="Tipos de trabajo">
          {jumps.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <article className="n-case" id="trabajos-marca">
          <div className="n-case-copy">
            <p className="n-tag">
              Cliente · kiss by may · perfumes y belleza
            </p>
            <h3 className="n-h3">
              Misma tienda, <span className="b">otra marca.</span>
            </h3>
            <p className="n-muted">
              Logo nuevo, sistema de marca, catálogo de perfumes e historias
              para Instagram y WhatsApp. Todo con la misma línea visual.
            </p>
            <dl className="n-facts">
              {kissByMay.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.value}</dt>
                  <dd>{fact.label}</dd>
                </div>
              ))}
            </dl>
            <ul className="n-arrows">
              <li>Logo y sistema de marca</li>
              <li>Catálogo de perfumes con precios en colones</li>
              <li>Historias de pago y entrega, posts y colecciones</li>
            </ul>
            <a className="n-btn n-btn-ghost n-btn-s" href={kissByMay.path}>
              Ver el caso completo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="n-mosaic">
            <figure className="n-mosaic-tall">
              <DeferredImg
                {...caseImage("historia-catalogo")}
                width={600}
                height={1066}
                alt="Historia de kiss by may que anuncia el catálogo nuevo de perfumes"
              />
              <figcaption>Historia</figcaption>
            </figure>
            <figure>
              <DeferredImg
                {...caseImage("logo-despues")}
                width={600}
                height={260}
                alt="Logo nuevo de kiss by may"
              />
              <figcaption>Logo</figcaption>
            </figure>
            <figure>
              <DeferredImg
                {...caseImage("post-para-ella")}
                width={600}
                height={750}
                alt="Post de kiss by may con cuatro perfumes y sus precios"
              />
              <figcaption>Post</figcaption>
            </figure>
            <figure className="n-mosaic-wide">
              <DeferredImg
                {...caseImage("catalogo-pagina")}
                width={600}
                height={848}
                alt="Página del catálogo de kiss by may con doce perfumes y precios"
              />
              <figcaption>Catálogo</figcaption>
            </figure>
          </div>
        </article>

        <Block
          id="trabajos-videos"
          title="Videos y contenido"
          accent="para redes."
          lead="Reels con creadoras hechas con IA, comerciales desde una foto, recorridos de propiedades y anuncios de catálogo de 10 segundos. Tocá uno para verlo con sonido."
          note="Ejemplos: los primeros cinco usan marcas ficticias; personas, voces y escenas hechas con IA. Los anuncios de catálogo muestran productos de marcas que pertenecen a sus dueños y no son trabajos para esas marcas."
        >
          <Row label={`Videos con IA: ${workVideos.length} ejemplos`}>
            {workVideos.map((item) => (
              <VideoCard key={item.id} item={item} headingLevel={4} />
            ))}
          </Row>
        </Block>

        <Block
          id="trabajos-webs"
          title="Páginas"
          accent="web."
          lead="Pensadas primero para el celular, donde tus clientes te buscan. Tocá una captura para ver otra sección o abrila en vivo."
          note="Propuestas de diseño hechas por NUVRO."
        >
          <Row label={`Páginas web: ${workSites.length} propuestas`}>
            {workSites.map((site) => (
              <SiteCard key={site.id} site={site} />
            ))}
          </Row>
        </Block>

        <Block
          id="trabajos-menus"
          title="Menús"
          accent="QR."
          lead="Cartas para ver desde el celular al escanear un código en la mesa."
          note="Propuestas de diseño hechas por NUVRO."
        >
          <Row label={`Menús QR: ${workMenus.length} propuestas`}>
            {workMenus.map((site) => (
              <SiteCard key={site.id} site={site} />
            ))}
          </Row>
        </Block>

        <div className="n-block n-demos" id="demostraciones">
          <div className="n-block-head">
            <h3 className="n-h3">
              Probalo <span className="b">vos.</span>
            </h3>
            <p>
              Demostraciones interactivas con negocios y datos ficticios. No se
              hacen pedidos ni se envían mensajes.
            </p>
          </div>
          {playOpen ? (
            <Playground />
          ) : (
            <button
              type="button"
              className="n-btn n-btn-ghost"
              onClick={() => setPlayOpen(true)}
            >
              Abrir las demostraciones
            </button>
          )}
        </div>

        <div className="n-works-cta">
          <p className="n-h3">¿Querés algo así para tu negocio?</p>
          <a
            className="n-btn"
            href={whatsappUrl(
              "Hola NUVRO, vi sus trabajos y quiero algo así para mi negocio.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location="trabajos"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Escribinos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
