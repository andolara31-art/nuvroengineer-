import {
  useEffect,
  useId,
  useState,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  Clapperboard,
  LayoutTemplate,
  Menu,
  MessageCircle,
  QrCode,
  Search,
  ShoppingBag,
  Star,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { BUSINESS_WHATSAPP_DISPLAY, whatsappUrl } from "../../lib/site";
import "./site-header.css";

type Solution = {
  name: string;
  href: string;
  description: string;
  terms: string;
  icon: LucideIcon;
};

const solutions: Solution[] = [
  {
    name: "Página web",
    icon: LayoutTemplate,
    href: "/diseno-web-costa-rica",
    description: "Lo que ofrecés, tus horarios y cómo escribirte.",
    terms:
      "diseno web pagina paginas sitio presencia digital negocio landing catalogo",
  },
  {
    name: "Respuestas automáticas",
    icon: Workflow,
    href: "/automatizaciones-negocios",
    description: "Que lo que siempre te preguntan se responda solo.",
    terms:
      "automatizaciones automatizacion whatsapp consultas clientes procesos",
  },
  {
    name: "Menú con código QR",
    icon: QrCode,
    href: "/menu-qr-restaurantes",
    description: "Tus clientes ven el menú escaneando un código.",
    terms: "menu qr restaurante restaurantes cafeteria soda carta comida",
  },
  {
    name: "Reseñas en Google",
    icon: Star,
    href: "/resenas-google-qr-nfc",
    description: "Una placa para que te dejen reseñas con un toque.",
    terms:
      "resena resenas google qr nfc base soporte placa tarjeta opiniones reputacion",
  },
  {
    name: "Tienda en línea",
    icon: ShoppingBag,
    href: "/tiendas-online-shopify",
    description: "Tus productos con precio y carrito para comprar.",
    terms:
      "tienda tiendas ecommerce e-commerce shopify comercio electronico vender productos catalogo carrito pagos",
  },
  {
    name: "Videos con IA",
    icon: Clapperboard,
    href: "/videos-publicidad-negocios",
    description: "Videos para Reels, TikTok y WhatsApp.",
    terms:
      "video videos ia inteligencia artificial ugc tiktok reels comercial inmobiliario publicidad anuncios promocion contenido redes sociales piezas negocios",
  },
  {
    name: "Inteligencia artificial (IA)",
    icon: Bot,
    href: "/ia-para-negocios",
    description: "Herramientas que te ahorran tareas repetidas.",
    terms: "inteligencia artificial ai aprender formacion",
  },
];
const searchablePages: Omit<Solution, "icon">[] = [
  ...solutions,
  {
    name: "Caso real: kiss by may",
    href: "/casos/kiss-by-may",
    description:
      "Logo nuevo, sistema de marca, historias y catálogo de perfumes.",
    terms:
      "caso casos cliente kiss by may kissbymay belleza perfumes maquillaje logo marca identidad catalogo historias instagram",
  },
  {
    name: "Trabajos de NUVRO",
    href: "/#trabajos",
    description: "Videos con IA, páginas web y menús QR hechos por NUVRO.",
    terms:
      "trabajos portafolio ejemplos proyectos videos webs paginas menus qr reels",
  },
  {
    name: "Paquetes para tu negocio",
    href: "/#paquetes",
    description: "Combinaciones de servicios según lo que necesitás resolver.",
    terms:
      "paquete paquetes presencia lanzamiento ventas crecimiento negocio soluciones",
  },
  {
    name: "Guía de IA y automatización para pymes",
    href: "/guias/ia-y-automatizacion-para-pymes",
    description: "Ideas prácticas para empezar con criterio.",
    terms: "aprender guia recursos inteligencia artificial procesos",
  },
];
const normalizeSearch = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

function ServiceSearch({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);
  const terms = normalizeSearch(submittedQuery ?? "")
    .split(/\s+/)
    .filter(Boolean);
  const results = searchablePages.filter((page) => {
    const text = normalizeSearch(
      `${page.name} ${page.description} ${page.terms}`,
    );
    return terms.every((term) =>
      term.length <= 2 ? text.split(/\W+/).includes(term) : text.includes(term),
    );
  });
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedQuery(query.trim());
  }
  return (
    <div
      className={`n-search${compact ? " n-search-compact" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") setSubmittedQuery(null);
      }}
    >
      <form className="n-search-form" role="search" onSubmit={search}>
        <label className="n-sr" htmlFor={`${id}-query`}>
          Buscar soluciones y recursos
        </label>
        <input
          id={`${id}-query`}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscá una solución"
          maxLength={100}
          aria-controls={submittedQuery !== null ? `${id}-results` : undefined}
          autoComplete="off"
        />
        <button type="submit" aria-label="Buscar">
          <Search size={19} strokeWidth={2} />
        </button>
      </form>
      {submittedQuery !== null && (
        <div className="n-search-results" id={`${id}-results`}>
          <div className="n-search-top">
            <p role="status">
              {results.length
                ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"}${submittedQuery ? ` para “${submittedQuery}”` : " disponibles"}`
                : `Sin resultados para “${submittedQuery}”`}
            </p>
            <button
              type="button"
              onClick={() => setSubmittedQuery(null)}
              aria-label="Cerrar resultados"
            >
              <X size={18} />
            </button>
          </div>
          {results.length ? (
            <ul>
              {results.map((page) => (
                <li key={page.href}>
                  <a href={page.href}>
                    <span>
                      <strong>{page.name}</strong>
                      <small>{page.description}</small>
                    </span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="n-search-empty">
              Probá con “web”, “reseñas”, “Shopify” o “videos”. También podés{" "}
              <a href="/#contacto">contarnos qué necesitás</a>.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function useCloseMenusOnOutsideClick() {
  useEffect(() => {
    const menus = () =>
      document.querySelectorAll<HTMLDetailsElement>("details.n-menu[open]");
    const onClick = (event: MouseEvent) => {
      menus().forEach((menu) => {
        if (!menu.contains(event.target as Node)) menu.removeAttribute("open");
      });
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      menus().forEach((menu) => {
        menu.removeAttribute("open");
        menu.querySelector("summary")?.focus();
      });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
}

const links = [
  { href: "/#trabajos", label: "Trabajos" },
  { href: "/#que-necesito", label: "¿Qué necesito?" },
  { href: "/#paquetes", label: "Paquetes" },
  { href: "/#proceso", label: "Cómo trabajamos" },
  { href: "/#preguntas", label: "Preguntas" },
];

/* Cierra el menú del celular al tocar un enlace */
function closeOnLink(event: ReactMouseEvent<HTMLElement>) {
  if ((event.target as Element).closest("a"))
    event.currentTarget.closest("details")?.removeAttribute("open");
}

export default function SiteHeader() {
  useCloseMenusOnOutsideClick();
  const contact = whatsappUrl(
    "Hola, me gustaría conocer las soluciones de NUVRO para mi negocio.",
  );
  return (
    <>
      <a className="n-skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="n-header">
        <div className="n-wrap n-header-row">
          <a className="n-brand" href="/" aria-label="NUVRO ENGINEER, inicio">
            NUVRO ENGINEER
          </a>

          <nav className="n-nav" aria-label="Navegación principal">
            <details className="n-menu n-services">
              <summary>
                Servicios <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <div className="n-panel n-services-panel">
                {solutions.map(({ href, name, description, icon: Icon }) => (
                  <a key={href} href={href}>
                    <span className="n-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span>
                      <strong>{name}</strong>
                      <small>{description}</small>
                    </span>
                  </a>
                ))}
              </div>
            </details>
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="n-header-actions">
            <details className="n-menu n-search-menu">
              <summary aria-label="Buscar una solución">
                <Search size={19} strokeWidth={2} aria-hidden="true" />
              </summary>
              <div className="n-panel n-search-panel">
                <ServiceSearch />
              </div>
            </details>
            <a
              className="n-btn n-btn-s n-header-cta"
              href={contact}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-location="encabezado"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Escribinos
            </a>
            <details className="n-menu n-mobile">
              <summary aria-label="Menú principal">
                <Menu className="n-open" size={22} aria-hidden="true" />
                <X className="n-close" size={22} aria-hidden="true" />
                <span>Menú</span>
              </summary>
              <div className="n-mobile-panel" onClick={closeOnLink}>
                <ServiceSearch compact />
                <nav aria-label="Navegación principal móvil">
                  <a href="/">Inicio</a>
                  <details className="n-mobile-services">
                    <summary>
                      Servicios <ChevronDown size={16} aria-hidden="true" />
                    </summary>
                    <div>
                      {solutions.map(({ href, name, icon: Icon }) => (
                        <a key={href} href={href}>
                          <Icon size={17} strokeWidth={2} aria-hidden="true" />
                          {name}
                        </a>
                      ))}
                    </div>
                  </details>
                  {links.map((link) => (
                    <a key={link.href} href={link.href}>
                      {link.label}
                    </a>
                  ))}
                  <a href="/#contacto">Contacto</a>
                </nav>
                <a
                  className="n-btn"
                  href={contact}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Escribinos por WhatsApp
                </a>
                <p className="n-mobile-meta">
                  {BUSINESS_WHATSAPP_DISPLAY} · @nuvroengineer
                </p>
              </div>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}
