import { whatsappUrl, BUSINESS_WHATSAPP_DISPLAY } from "../../lib/site";
import "./site-expansion.css";

export default function SiteInfo({ page }: { page: string }) {
  const privacy = page === "/privacidad";
  const about = page === "/sobre-nuvro";
  return (
    <main id="contenido" className="n-wrap site-info">
      <nav aria-label="Ruta de navegación" className="n-crumbs">
        <a href="/">Inicio</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">
          {privacy
            ? "Privacidad"
            : about
              ? "Sobre NUVRO"
              : "Página no encontrada"}
        </span>
      </nav>
      <p className="n-kicker">NUVRO ENGINEER · Costa Rica</p>
      <h1>
        {privacy ? (
          <>
            Tu información, <span className="b">con claridad.</span>
          </>
        ) : about ? (
          <>
            Tecnología útil para el trabajo{" "}
            <span className="b">de cada día.</span>
          </>
        ) : (
          <>
            Esta página <span className="b">no está disponible.</span>
          </>
        )}
      </h1>
      {privacy ? (
        <>
          <h2>Cuando nos contactás</h2>
          <p>
            El formulario prepara un mensaje en tu dispositivo y abre WhatsApp
            para que lo revisés y lo enviés. La web no registra ese mensaje en
            una base de datos propia. Al enviarlo, compartís los datos que
            incluyás con NUVRO ENGINEER y con WhatsApp, según las condiciones de
            ese servicio.
          </p>
          <p>
            Usamos la información que nos compartís para atender tu consulta y
            dar seguimiento a lo solicitado. Podés consultar sobre el uso de tus
            datos o pedir que dejemos de contactarte por el mismo canal de
            WhatsApp.
          </p>
          <h2>Medición de visitas</h2>
          <p>
            Usamos Vercel Web Analytics para contar visitas. No usa cookies, no
            te identifica como persona y la dirección de la página se envía sin
            parámetros. Si elegís «Solo necesarias», no se envía nada.
          </p>
          <p>
            Si Google Analytics está configurado y lo permitís, se miden visitas
            y acciones como abrir un contacto. El texto de tus mensajes, tu
            nombre de negocio y tu correo no se incluyen en los eventos que
            envía esta web. No contamos un clic como una consulta recibida ni
            como una venta.
          </p>
          <p>
            Tu preferencia se conserva en este navegador. Podés cambiarla aquí:
          </p>
          <button
            className="n-btn"
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("nuvro:open-privacy"))
            }
          >
            Cambiar preferencia de medición
          </button>
          <h2>Servicios que hacen funcionar la web</h2>
          <p>
            La web se aloja en Vercel y las tipografías se cargan desde el
            mismo sitio. Al cargar la página, el proveedor del alojamiento
            puede recibir información técnica de conexión. Las demostraciones funcionan con datos
            ficticios dentro de la página y no envían pedidos ni avisos reales.
          </p>
          <p>
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacidad de Google ↗
            </a>{" "}
            ·{" "}
            <a
              href="https://www.whatsapp.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacidad de WhatsApp ↗
            </a>{" "}
            ·{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacidad de Vercel ↗
            </a>
          </p>
        </>
      ) : about ? (
        <>
          <p>
            NUVRO ENGINEER es una firma de soluciones digitales operada por
            Anderson Lara desde Palmares, Alajuela. Trabajamos de forma remota
            con negocios de todo Costa Rica: atención directa para entender qué
            necesitás, definir el proyecto y llevarlo a una entrega concreta.
          </p>
          <p>
            Creamos páginas web, tiendas online y Shopify, menús y catálogos,
            presencia digital, bases QR o NFC para invitar a dejar reseñas
            auténticas en Google, y videos simples y piezas publicitarias.
            También resolvemos tareas repetitivas con automatizaciones e IA
            aplicada cuando la operación realmente lo necesita.
          </p>
          <h2>Cómo trabajamos</h2>
          <p>
            Primero conversamos sobre tu negocio. Después definimos alcance,
            entregables, plazos, revisiones y costo en una cotización. La
            propuesta aclara qué se construye, qué requiere herramientas de
            terceros y cómo vas a utilizarlo. Empezamos con el anticipo
            confirmado y los materiales necesarios; revisamos el resultado con
            vos antes de la entrega.
          </p>
          <h2>No termina al publicar</h2>
          <p>
            Todo servicio incluye 30 días de soporte postentrega. Si necesitás
            mantenimiento continuo, podés contratar un plan NUVRO CARE de forma
            opcional, con tareas y límites definidos. No prometemos cambios
            ilimitados ni resultados de ventas garantizados.
          </p>
          <p>
            Consultá nuestras{" "}
            <a href="/politicas-de-servicio">políticas de servicio</a> para
            conocer el proceso, los pagos, los accesos y el soporte antes de
            cotizar.
          </p>
          <h2>Qué podés evaluar antes de conversar</h2>
          <p>
            Podés ver nuestros trabajos y probar las demostraciones. Cada pieza
            dice qué es: kiss by may es un cliente real; las páginas web y los
            menús son propuestas de diseño hechas por NUVRO; los videos son
            ejemplos con marcas ficticias, con personas y voces hechas con IA;
            y las demostraciones usan datos ficticios.
          </p>
          <a className="n-btn n-btn-ghost" href="/#trabajos">
            Ver trabajos <span aria-hidden="true">↗</span>
          </a>
          <h2>Conversemos sobre tu negocio</h2>
          <p>Contacto comercial: WhatsApp {BUSINESS_WHATSAPP_DISPLAY}.</p>
          <a
            className="n-btn"
            href={whatsappUrl("Hola NUVRO, quiero conversar sobre mi negocio.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escribir a NUVRO <span aria-hidden="true">↗</span>
          </a>
        </>
      ) : (
        <>
          <p>
            Revisá el enlace o elegí una solución desde la página principal.
          </p>
          <a className="n-btn" href="/">
            Volver al inicio →
          </a>
        </>
      )}
    </main>
  );
}
