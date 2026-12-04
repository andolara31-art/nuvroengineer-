import { servicePages, type ServicePageContent } from "../../content/services";
import LearningSection from "./LearningSection";
import VideoTypes from "./VideoTypes";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { workMenus, workSites } from "../../content/works";
import { SiteCard, Row } from "./WorksSection";
import "./services.css";

const examples: Record<
  string,
  { title: string; situation: string; flow: string[]; note: string }
> = {
  web: {
    title: "Una página para un negocio de servicios",
    situation:
      "Una persona encuentra tu negocio desde Google o Instagram y quiere saber si atendés lo que necesita.",
    flow: [
      "Lee una descripción clara del servicio y a quién va dirigido.",
      "Revisa qué incluye, ejemplos de trabajo y respuestas a sus dudas.",
      "Toca «Consultar este servicio» y llega a un contacto con contexto.",
    ],
    note: "El recorrido se adapta a tu oferta y a cómo recibís consultas. La web puede facilitar el contacto; el cierre necesita seguimiento de tu equipo.",
  },
  automatizacion: {
    title: "De consulta nueva a seguimiento organizado",
    situation:
      "El equipo recibe una solicitud de cotización y necesita saber quién la atiende y en qué estado quedó.",
    flow: [
      "La solicitud entra con los datos mínimos definidos.",
      "El flujo revisa los campos y crea un registro o avisa si falta información.",
      "La persona responsable recibe un aviso y confirma el siguiente paso.",
    ],
    note: "Es un ejemplo de proceso. Las herramientas, los permisos, los avisos y los costes de conexión se confirman para cada proyecto.",
  },
  "menu-qr": {
    title: "Del código en la mesa al plato que buscan",
    situation:
      "Un grupo llega a una cafetería y quiere revisar las opciones desde el celular.",
    flow: [
      "Escanea el QR y abre el menú web.",
      "Elige una categoría y consulta descripciones y precios.",
      "Hace el pedido por el canal de atención definido por el restaurante.",
    ],
    note: "La carta de ejemplo no corresponde a un restaurante real. Un menú web no implica por sí solo pedidos automáticos o cobros conectados.",
  },
  ia: {
    title: "Preparar una respuesta sin inventar condiciones",
    situation:
      "Querés responder una consulta usando únicamente la información confirmada de tu servicio.",
    flow: [
      "Le das a la herramienta el servicio, las condiciones aprobadas y el tono de tu negocio.",
      "Pedís un borrador corto que marque cualquier dato faltante.",
      "Revisás la información y ajustás la respuesta antes de enviarla.",
    ],
    note: "Ejemplo de instrucción: «Usá solo la información que te comparto. Si falta un precio o una condición, pedime ese dato. Prepará un borrador para que yo lo revise».",
  },
};

/* Trabajos reales que acompañan a cada servicio (solo donde los hay) */
const showcases: Record<
  string,
  { title: string; lead: string; items: typeof workSites; note: string }
> = {
  web: {
    title: "Páginas que ya diseñamos.",
    lead: "Tocá una captura para ver otra sección o abrila en vivo.",
    items: workSites,
    note: "Propuestas de diseño hechas por NUVRO, no clientes.",
  },
  "menu-qr": {
    title: "Menús que ya diseñamos.",
    lead: "Cartas para ver desde el celular al escanear un código en la mesa.",
    items: workMenus,
    note: "Propuestas de diseño hechas por NUVRO, no clientes.",
  },
};

export default function ServicePage({ page }: { page: ServicePageContent }) {
  const contactHref = `/?servicio=${page.path.slice(1)}#contacto`;
  const example = examples[page.demoId];
  const showcase = showcases[page.demoId];
  const isVideos = page.demoId === "videos-publicidad-negocios";
  const label = page.eyebrow.split(" / ")[0];
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <main id="contenido" className="service-page">
      <section className="svc-hero">
        <div className="n-wrap">
          <nav aria-label="Ruta de navegación" className="n-crumbs">
            <a href="/">Inicio</a>
            <span aria-hidden="true">/</span>
            <a href="/#servicios">Servicios</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{label}</span>
          </nav>
          <div className="svc-hero-grid">
            <div>
              <p className="n-kicker">{page.eyebrow}</p>
              <h1>{page.name}</h1>
            </div>
            <div className="svc-hero-copy">
              <p className="n-lead">{page.intro}</p>
              <div className="svc-hero-actions">
                <a className="n-btn" href={contactHref}>
                  Hablemos de tu proyecto
                  <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
                </a>
              </div>
              <p className="n-note">empezamos por entender qué necesitás</p>
            </div>
          </div>
        </div>
      </section>

      {showcase && (
        <section
          className="n-section svc-works"
          aria-labelledby="svc-works-title"
        >
          <div className="n-wrap">
            <div className="n-section-head">
              <div>
                <p className="n-kicker">Trabajos</p>
                <h2 id="svc-works-title">{showcase.title}</h2>
              </div>
              <p>{showcase.lead}</p>
            </div>
            <Row label={showcase.title}>
              {showcase.items.map((site) => (
                <SiteCard key={site.id} site={site} headingLevel={3} />
              ))}
            </Row>
            <p className="svc-honest">{showcase.note}</p>
          </div>
        </section>
      )}

      {isVideos && <VideoTypes />}

      <section className="n-section" aria-labelledby="service-scope-title">
        <div className="n-wrap svc-split">
          <div className="svc-split-head">
            <p className="n-kicker">{num()} · Qué trabajamos</p>
            <h2 id="service-scope-title">
              Un alcance claro. <span className="b">Un paso útil.</span>
            </h2>
            <p>
              Estos son los puntos que revisamos para preparar tu propuesta.
              Los entregables y las funciones se acuerdan según el proyecto.
            </p>
          </div>
          <ul className="svc-list">
            {page.deliverables.map((item, index) => (
              <li key={item}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {example && (
        <section className="n-section" aria-labelledby="service-example-title">
          <div className="n-wrap svc-split">
            <div className="svc-split-head">
              <p className="n-kicker">{num()} · Un ejemplo para entenderlo</p>
              <h2 id="service-example-title">{example.title}</h2>
              <p>{example.situation}</p>
              <a className="n-link" href="/#demostraciones">
                Probá las demostraciones
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="n-card svc-example">
              <span className="n-tag">Escenario ilustrativo</span>
              <ol>
                {example.flow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="svc-example-note">{example.note}</p>
            </div>
          </div>
        </section>
      )}

      <section className="n-section" aria-labelledby="service-process-title">
        <div className="n-wrap">
          <div className="n-section-head">
            <div>
              <p className="n-kicker">{num()} · Cómo lo hacemos</p>
              <h2 id="service-process-title">
                {isVideos ? (
                  <>
                    Así lo <span className="b">hacemos.</span>
                  </>
                ) : (
                  <>
                    Del problema <span className="b">al proceso.</span>
                  </>
                )}
              </h2>
            </div>
          </div>
          <ol className="svc-steps">
            {page.steps.map((step, index) => (
              <li key={step.title} className="n-card">
                <span className="svc-step-n" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="n-section" aria-labelledby="service-faq-title">
        <div className="n-wrap svc-split">
          <div className="svc-split-head">
            <p className="n-kicker">{num()} · Antes de empezar</p>
            <h2 id="service-faq-title">
              Preguntas <span className="b">con respuesta.</span>
            </h2>
          </div>
          <div className="n-faq">
            {page.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {page.path === "/ia-para-negocios" && <LearningSection />}

      <section className="n-section" aria-labelledby="service-related-title">
        <div className="n-wrap">
          <p className="n-kicker">Se complementa con</p>
          <h2 id="service-related-title" className="svc-related-title">
            Cada pieza tiene <span className="b">su propósito.</span>
          </h2>
          <ul className="svc-related">
            {servicePages
              .filter((item) => item.path !== page.path)
              .map((item) => (
                <li key={item.path}>
                  <a href={item.path}>
                    <span>{item.eyebrow.split(" / ")[0]}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="n-section svc-cta-wrap" aria-labelledby="service-cta-title">
        <div className="n-wrap">
          <div className="svc-cta">
            <div>
              <h2 id="service-cta-title">
                Contanos qué querés <span className="b">resolver.</span>
              </h2>
              <p>
                Alcance y condiciones por escrito, atención directa con
                Anderson y 30 días de soporte postentrega.{" "}
                <a href="/politicas-de-servicio">
                  Conocé nuestras políticas de servicio
                </a>
                .
              </p>
              {page.path === "/resenas-google-qr-nfc" && (
                <p>
                  Las opiniones deben reflejar experiencias reales, sin premios
                  ni selección de reseñas positivas.{" "}
                  <a
                    href="https://support.google.com/contributionpolicy/answer/7400114?hl=es"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política oficial de Google Maps ↗
                  </a>
                </p>
              )}
              {page.path === "/tiendas-online-shopify" && (
                <p>
                  La contratación de NUVRO y los cargos de la plataforma se
                  acuerdan por separado.{" "}
                  <a
                    href="https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Información de facturación de Shopify ↗
                  </a>
                </p>
              )}
            </div>
            <a className="n-btn n-btn-light" href={contactHref}>
              <MessageCircle size={19} strokeWidth={2.2} aria-hidden="true" />
              Solicitar una propuesta
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
