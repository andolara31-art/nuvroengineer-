import { ArrowUpRight } from "lucide-react";
import { commercialPackages } from "../../content/packages";
import "./commercial-packages.css";

export default function CommercialPackages() {
  return (
    <section
      id="paquetes"
      className="n-section commercial-packages"
      aria-labelledby="packages-title"
    >
      <div className="n-wrap">
        <div className="n-section-head">
          <div>
            <p className="n-kicker">Paquetes</p>
            <h2 id="packages-title">
              Un paquete. <span className="b">Una necesidad clara.</span>
            </h2>
          </div>
          <p>
            Elegí el punto de partida que se parece a lo que necesitás.
            Conversamos sobre tu negocio y te enviamos una propuesta con el
            alcance, los entregables y las condiciones.
          </p>
        </div>
        <div className="commercial-package-grid">
          {commercialPackages.map((item, index) => (
            <article className="commercial-package" key={item.id}>
              <span className="commercial-package-n" aria-hidden="true">
                0{index + 1}
              </span>
              <p className="commercial-package-audience">{item.audience}</p>
              <h3>{item.name}</h3>
              <p className="commercial-package-description">
                {item.description}
              </p>
              <p className="commercial-package-ideal">
                <strong>Ideal si</strong> {item.ideal}
              </p>
              <ul>
                {item.items.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="commercial-package-scope">{item.scope}</p>
              <a
                className="n-link"
                href={`/?servicio=paquetes&paquete=${item.id}#contacto`}
                aria-label={`Consultar el paquete ${item.name}`}
              >
                Consultar este paquete{" "}
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <div className="commercial-package-extra">
          <p>
            ¿Necesitás vender en línea, una base para reseñas o contenido para
            promocionar tu negocio? También podemos trabajar una de esas
            soluciones por separado.
          </p>
          <a className="n-link" href="#que-necesito">
            Encontrá tu primer paso{" "}
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
        <a
          className="n-link commercial-policies"
          href="/politicas-de-servicio"
        >
          Leé cómo trabajamos: alcance, pagos y soporte{" "}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
