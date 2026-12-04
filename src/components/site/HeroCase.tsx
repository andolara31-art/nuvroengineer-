import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "../../lib/site";
import "./hero-case.css";

/*
  «Así lo resolvimos»: el caso real de kiss by may como pieza principal de la
  portada. Capturas reales de cómo la tienda explicaba sus formas de entrega.
  Las dos se ven siempre (se entiende sin tocar nada); los botones cambian cuál
  se destaca y qué notas se muestran. Las notas describen solo lo que se ve en
  las capturas: sin métricas, chats ni testimonios.
*/
type View = "antes" | "despues";

const BASE = "/trabajos/kiss-by-may";

const shots: Record<
  View,
  {
    src: string;
    alt: string;
    marks: { n: number; x: number; y: number }[];
    notes: string[];
  }
> = {
  antes: {
    src: `${BASE}/entrega-antes-600.webp`,
    alt: "Historia anterior de kiss by may sobre formas de entrega: muchos colores, íconos y tipos de letra, y la frase «Pregunta cobertura»",
    marks: [
      { n: 1, x: 91, y: 25 },
      { n: 2, x: 74, y: 49 },
      { n: 3, x: 50, y: 85 },
    ],
    notes: [
      "Varias letras, íconos y adornos compiten por la atención.",
      "«Pregunta cobertura»: para saber si llegaba, había que escribir.",
      "Termina sin un contacto: no dice dónde pedir.",
    ],
  },
  despues: {
    src: `${BASE}/entrega-despues-600.webp`,
    alt: "Historia nueva de kiss by may sobre formas de entrega: tres opciones numeradas en una columna, con las zonas de entrega gratis y el WhatsApp al pie",
    marks: [
      { n: 1, x: 7, y: 47 },
      { n: 2, x: 82, y: 53 },
      { n: 3, x: 12, y: 94 },
    ],
    notes: [
      "Las 3 formas de entrega, numeradas y en una sola columna.",
      "Dice dónde es gratis: San Ramón, Palmares y Alajuela. Ya no hay que preguntar.",
      "WhatsApp e Instagram al pie, para escribir solo si hace falta.",
    ],
  },
};

function Shot({
  view,
  active,
  onPick,
}: {
  view: View;
  active: boolean;
  onPick: () => void;
}) {
  const shot = shots[view];
  return (
    <button
      type="button"
      className={`hc-shot hc-shot-${view}${active ? " is-active" : ""}`}
      onClick={onPick}
      aria-pressed={active}
      aria-label={`Ver ${view === "antes" ? "el antes" : "el después"}`}
    >
      <span className="hc-tag" aria-hidden="true">
        {view === "antes" ? "antes" : "después"}
      </span>
      <span className="hc-frame">
        <img
          src={shot.src}
          srcSet={`${shot.src.replace("-600.", "-360.")} 360w, ${shot.src} 600w`}
          sizes="(max-width: 900px) 44vw, 250px"
          width={600}
          height={1066}
          alt={shot.alt}
          loading="lazy"
          decoding="async"
        />
        {active &&
          shot.marks.map((mark) => (
            <span
              key={mark.n}
              className="hc-mark"
              style={{ left: `${mark.x}%`, top: `${mark.y}%` }}
              aria-hidden="true"
            >
              {mark.n}
            </span>
          ))}
      </span>
    </button>
  );
}

export default function HeroCase() {
  const [view, setView] = useState<View>("despues");
  const current = shots[view];

  return (
    <figure className="hc" id="asi-lo-resolvimos" aria-labelledby="hc-title">
      <div className="hc-head">
        <span className="hc-kicker">Así lo resolvimos</span>
        <span className="hc-real">Caso real</span>
      </div>
      <p className="hc-title" id="hc-title">
        kiss by may: cómo explicaba sus formas de entrega
      </p>

      <div
        className="hc-toggle"
        role="group"
        aria-label="Comparar antes y después"
      >
        <button
          type="button"
          aria-pressed={view === "antes"}
          onClick={() => setView("antes")}
        >
          Antes
        </button>
        <button
          type="button"
          aria-pressed={view === "despues"}
          onClick={() => setView("despues")}
        >
          Después
        </button>
      </div>

      <div className="hc-stage" data-view={view}>
        <Shot
          view="antes"
          active={view === "antes"}
          onPick={() => setView("antes")}
        />
        <Shot
          view="despues"
          active={view === "despues"}
          onPick={() => setView("despues")}
        />
      </div>

      <div className="hc-notes">
        <ol key={view} aria-live="polite">
          {current.notes.map((note, index) => (
            <li key={note}>
              <span className="hc-note-n" aria-hidden="true">
                {index + 1}
              </span>
              <span className="hc-note-text">{note}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="hc-actions">
        <a
          className="brand-btn brand-btn-primary hc-cta"
          href={whatsappUrl(
            "Hola NUVRO, vi el caso de kiss by may. Quiero ordenar algo así en mi negocio.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-location="portada-caso"
        >
          <MessageCircle size={20} strokeWidth={2.2} aria-hidden="true" />
          Quiero ordenar algo así en mi negocio
        </a>
        <a className="hc-link" href="/casos/kiss-by-may">
          Ver el caso completo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </figure>
  );
}
