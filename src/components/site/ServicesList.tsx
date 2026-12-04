import { ArrowRight } from "lucide-react";
import "./services-list.css";

/* Servicios: empezamos por lo que hoy le cuesta vender al negocio */
const main = [
  {
    href: "/diseno-web-costa-rica",
    name: "Páginas web",
    body: "Para que te encuentren en Google y entiendan qué vendés en segundos.",
  },
  {
    href: "/videos-publicidad-negocios",
    name: "Contenido para redes",
    body: "Videos con IA, posts e historias con una sola línea visual.",
  },
  {
    href: "/casos/kiss-by-may",
    name: "Catálogos y marca",
    body: "Logo, catálogo con precios y piezas listas para vender por WhatsApp.",
  },
  {
    href: "/automatizaciones-negocios",
    name: "Pedidos y automatizaciones",
    body: "Que cada pedido llegue completo y dejés de hacer tareas a mano.",
  },
];

const more = [
  ["/menu-qr-restaurantes", "Menú QR"],
  ["/tiendas-online-shopify", "Tienda en línea"],
  ["/resenas-google-qr-nfc", "Reseñas en Google"],
  ["/ia-para-negocios", "IA para tu negocio"],
] as const;

export default function ServicesList() {
  return (
    <section
      className="n-section n-services-list"
      id="servicios"
      aria-labelledby="services-title"
    >
      <div className="n-wrap">
        <div className="n-section-head">
          <div>
            <p className="n-kicker">Servicios</p>
            <h2 id="services-title">
              Empezamos por lo que{" "}
              <span className="b">hoy te cuesta vender.</span>
            </h2>
          </div>
        </div>
        <ol className="n-svc">
          {main.map((item, index) => (
            <li key={item.href}>
              <a href={item.href}>
                <span className="n-svc-n" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="n-svc-name">{item.name}</span>
                <span className="n-svc-body">{item.body}</span>
                <ArrowRight className="n-svc-arrow" size={24} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
        <div className="n-svc-more">
          <span>También:</span>
          {more.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
