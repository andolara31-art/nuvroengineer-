import { ArrowDown, MessageCircle, Play } from "lucide-react";
import { whatsappUrl } from "../../lib/site";
import { findVideo } from "../../content/works";
import { openWorkVideo } from "./WorkMedia";
import "./home-hero.css";

/*
  Portada: el titular vende el resultado y, a la derecha, tres celulares con
  trabajo real de NUVRO (un video con IA, una web y un catálogo).
*/
const video = findVideo("nela-belleza");

export default function CorporateHero() {
  return (
    <section className="n-hero" aria-labelledby="hero-title">
      <div className="n-wrap n-hero-grid">
        <div className="n-hero-copy">
          <p className="n-kicker">Estudio digital · Palmares, Costa Rica</p>
          <h1 id="hero-title">
            Que te encuentren, entiendan qué vendés y{" "}
            <span className="b">sepan cómo comprarte.</span>
          </h1>
          <p className="n-lead">
            Hacemos webs, contenido para redes y catálogos, y ordenamos pedidos
            y consultas para negocios de Costa Rica.
          </p>
          <div className="n-hero-actions">
            <a
              className="n-btn"
              href={whatsappUrl("Hola NUVRO, te cuento cómo vendo hoy: ")}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-location="portada"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Contame cómo vendés hoy
            </a>
            <a className="n-btn n-btn-ghost" href="#trabajos">
              Ver trabajos
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <ul className="n-trust" aria-label="Cómo trabajamos">
            <li>Primera conversación sin costo</li>
            <li>Alcance por escrito</li>
            <li>30 días de soporte</li>
          </ul>
        </div>

        <div className="n-hero-phones">
          <p className="n-note n-hero-note" aria-hidden="true">
            todo hecho por NUVRO
            <svg width="44" height="38" viewBox="0 0 46 40" fill="none">
              <path
                d="M4 6c14 2 28 10 34 26M30 28l8 6 3-10"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </p>
          <button
            type="button"
            className="n-phone n-phone-1"
            onClick={(event) => openWorkVideo(video, event.currentTarget)}
            aria-label={`Ver video con sonido: ${video.title}`}
          >
            <img
              src={video.posterSmall}
              srcSet={`${video.posterSmall} 300w, ${video.poster} 540w`}
              sizes="(max-width: 900px) 160px, 232px"
              width={540}
              height={960}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span className="n-play" aria-hidden="true">
              <Play size={20} fill="currentColor" />
            </span>
          </button>
          <a
            className="n-phone n-phone-2"
            href="/diseno-web-costa-rica"
            aria-label="Páginas web: propuesta de diseño para Amana"
          >
            <img
              src="/trabajos/webs/amana-restaurant_arriba-480.webp"
              width={480}
              height={1039}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </a>
          <a
            className="n-phone n-phone-3"
            href="/casos/kiss-by-may"
            aria-label="Catálogo de kiss by may: ver el caso"
          >
            <img
              src="/trabajos/kiss-by-may/historia-catalogo-600.webp"
              width={600}
              height={1066}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </a>
          <span className="n-phone-tag n-phone-tag-1" aria-hidden="true">
            Video con IA
          </span>
          <span className="n-phone-tag n-phone-tag-2" aria-hidden="true">
            Web
          </span>
          <span className="n-phone-tag n-phone-tag-3" aria-hidden="true">
            Catálogo
          </span>
        </div>
      </div>
    </section>
  );
}
