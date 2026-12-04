import { MessageCircle, Ruler, Truck, BookOpen } from "lucide-react";
import { whatsappUrl } from "../../lib/site";
import TornEdge from "./TornEdge";
import "./orders-whatsapp.css";

/*
  Oferta para boutiques: pedidos por WhatsApp más ordenados, sin quitarles el
  catálogo que ya usan. Enlace directo para compartir: /#pedidos-whatsapp
*/
const MESSAGE = "Hola, vendo ropa por WhatsApp y quiero ordenar mis pedidos";

const points = [
  {
    icon: BookOpen,
    title: "Seguís con tu catálogo",
    body: "El de WhatsApp o Instagram que ya usás. No hay que empezar de cero: lo ordenamos.",
  },
  {
    icon: Ruler,
    title: "El pedido llega completo",
    body: "Prenda, talla, color y cantidad en el mismo mensaje, para no preguntar tres veces.",
  },
  {
    icon: Truck,
    title: "Entrega y pago, claros",
    body: "Zonas, costos de envío y formas de pago a la vista antes de que la clienta escriba.",
  },
];

export default function OrdersWhatsApp() {
  return (
    <section
      className="corp-section orders-wa"
      id="pedidos-whatsapp"
      aria-labelledby="orders-wa-title"
    >
      <TornEdge fill="#F7F7F4" seed={113} />
      <div className="corp-container orders-wa-layout">
        <div>
          <p className="corp-kicker">Para boutiques y tiendas de ropa</p>
          <h2 id="orders-wa-title">Pedidos por WhatsApp, más ordenados.</h2>
          <p className="orders-wa-lead">
            Si vendés por WhatsApp, te ayudamos a que cada pedido llegue con lo
            necesario y vos respondás menos lo mismo, sin quitarte el catálogo
            que ya usás.
          </p>
          <p className="brand-note">Lo vemos con tu forma de vender</p>
        </div>
        <div>
          <ul className="orders-wa-points">
            {points.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <span className="brand-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.2} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <span>{body}</span>
                </span>
              </li>
            ))}
          </ul>
          <a
            className="brand-btn brand-btn-primary orders-wa-cta"
            href={whatsappUrl(MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location="pedidos-whatsapp"
          >
            <MessageCircle size={20} strokeWidth={2.2} aria-hidden="true" />
            Quiero ordenar mis pedidos
          </a>
          <p className="orders-wa-preview">
            Se abre WhatsApp con este mensaje, listo para enviar:{" "}
            <q>{MESSAGE}</q>
          </p>
        </div>
      </div>
    </section>
  );
}
