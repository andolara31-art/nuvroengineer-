/*
  Demos de NUVRO con IA en el momento (DeepSeek, vía /api/demo-ia).
  Todo es de ejemplo: no se hacen pedidos, reservas ni se envían mensajes.
  Si la IA no responde, se usa un ejemplo preparado.
*/
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  BookOpen,
  Camera,
  Car,
  Check,
  CheckCheck,
  ChevronDown,
  Clock,
  Copy,
  Dumbbell,
  House,
  Inbox,
  Leaf,
  Loader2,
  Lock,
  Menu as MenuIcon,
  MessageCircle,
  Minus,
  PawPrint,
  Plus,
  RotateCcw,
  Scissors,
  Search,
  Send,
  ShoppingBag,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Truck,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  ACCENTS,
  colones,
  copyText,
  nowTime,
  useDemoAI,
} from "./demos/useDemoAI";
import {
  MENU_PRESET,
  MENU_SUGGESTIONS,
  REPLY_BUSINESSES,
  REPLY_SUGGESTIONS,
  WEB_PRESET,
  WEB_SUGGESTIONS,
  replyFallback,
  type MenuData,
  type MenuItem,
  type ReplyData,
  type WebData,
} from "./demos/presets";
import "./demo-apps.css";

const accentStyle = (color: string) =>
  ({ "--accent": ACCENTS[color] || ACCENTS.azul }) as CSSProperties;

/* ===================== Piezas compartidas ===================== */

function Generator({
  id,
  label,
  placeholder,
  suggestions,
  busy,
  message,
  onGenerate,
  children,
}: {
  id: string;
  label: string;
  placeholder: string;
  suggestions: string[];
  busy: boolean;
  message: string;
  onGenerate: (value: string) => void;
  children?: ReactNode;
}) {
  const [value, setValue] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (value.trim().length >= 3 && !busy) onGenerate(value.trim());
  }
  return (
    <form className="ai-gen" onSubmit={submit}>
      <label className="ai-gen-label" htmlFor={id}>
        {label}
      </label>
      <div className="ai-gen-row">
        <input
          id={id}
          type="text"
          value={value}
          maxLength={70}
          autoComplete="off"
          placeholder={placeholder}
          onChange={(event) => setValue(event.target.value)}
        />
        <button
          type="submit"
          className="ai-gen-go"
          disabled={busy || value.trim().length < 3}
        >
          {busy ? (
            <Loader2 size={18} className="ai-spin" aria-hidden="true" />
          ) : (
            <Sparkles size={18} aria-hidden="true" />
          )}
          {busy ? "Generando…" : "Generar con IA"}
        </button>
      </div>
      <div className="ai-gen-chips" role="group" aria-label="Ideas para probar">
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            disabled={busy}
            onClick={() => {
              setValue(item);
              onGenerate(item);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      {children}
      <p className="ai-gen-status" role="status">
        {message}
      </p>
    </form>
  );
}

function SourceBadge({ ai, busy }: { ai: boolean; busy: boolean }) {
  return (
    <p className="ai-source">
      {busy ? (
        <>
          <Loader2 size={14} className="ai-spin" aria-hidden="true" /> La IA
          está armando tu ejemplo…
        </>
      ) : ai ? (
        <>
          <Sparkles size={14} aria-hidden="true" /> Generado con IA · datos de
          ejemplo
        </>
      ) : (
        <>Ejemplo preparado · datos ficticios</>
      )}
    </p>
  );
}

function WhatsAppPreview({
  title,
  text,
  onBack,
  backLabel,
}: {
  title: string;
  text: string;
  onBack: () => void;
  backLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const headRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => headRef.current?.focus(), []);
  return (
    <div className="ai-wa">
      <div className="ai-wa-head">
        <span className="ai-wa-avatar" aria-hidden="true">
          <MessageCircle size={16} />
        </span>
        <span>
          <strong>{title}</strong>
          <small>Vista previa · no se envía</small>
        </span>
      </div>
      <div className="ai-wa-body">
        <p className="ai-wa-note" ref={headRef} tabIndex={-1}>
          Así le llegaría el mensaje al negocio por WhatsApp:
        </p>
        <p className="ai-wa-bubble">
          {text}
          <span className="ai-wa-time">
            {nowTime()} <CheckCheck size={14} aria-hidden="true" />
          </span>
        </p>
      </div>
      <div className="ai-wa-actions">
        <button
          type="button"
          className="ai-btn ai-btn-ghost"
          onClick={async () => setCopied(await copyText(text))}
        >
          {copied ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
          {copied ? "Copiado" : "Copiar mensaje"}
        </button>
        <button type="button" className="ai-btn" onClick={onBack}>
          <RotateCcw size={16} aria-hidden="true" /> {backLabel}
        </button>
      </div>
    </div>
  );
}

function Skeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="ai-skeleton" aria-hidden="true">
      <span className="ai-sk ai-sk-cover" />
      <span className="ai-sk ai-sk-line" />
      <span className="ai-sk ai-sk-chips" />
      {Array.from({ length: rows }, (_, i) => (
        <span key={i} className="ai-sk ai-sk-card" />
      ))}
    </div>
  );
}

function Stepper({
  name,
  count,
  onChange,
}: {
  name: string;
  count: number;
  onChange: (delta: number) => void;
}) {
  return (
    <span className="ai-stepper">
      <button
        type="button"
        onClick={() => onChange(-1)}
        aria-label={`Quitar un ${name}`}
      >
        <Minus size={15} strokeWidth={3} aria-hidden="true" />
      </button>
      <span aria-label={`${count} en el pedido`}>{count}</span>
      <button
        type="button"
        onClick={() => onChange(1)}
        aria-label={`Agregar otro ${name}`}
      >
        <Plus size={15} strokeWidth={3} aria-hidden="true" />
      </button>
    </span>
  );
}

/* ===================== 01 · Menú digital ===================== */

export function MenuApp() {
  const ai = useDemoAI<MenuData>("menu");
  const [data, setData] = useState<MenuData>(MENU_PRESET);
  const [fromAI, setFromAI] = useState(false);
  const [cat, setCat] = useState(0);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [sheet, setSheet] = useState<null | "cart" | "done">(null);
  const [entrega, setEntrega] = useState<"retiro" | "express">("retiro");
  const [nombre, setNombre] = useState("");
  const [nota, setNota] = useState("");
  const [bump, setBump] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const sheetHeadRef = useRef<HTMLHeadingElement>(null);
  const busy = ai.status === "loading";

  const items = useMemo(() => {
    const map: Record<string, MenuItem> = {};
    data.categorias.forEach((c) => c.items.forEach((i) => (map[i.id] = i)));
    return map;
  }, [data]);
  const lines = Object.entries(cart)
    .filter(([id]) => items[id])
    .map(([id, qty]) => ({ item: items[id], qty }));
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.qty * l.item.precio, 0);

  const q = query.trim().toLowerCase();
  const visible = q
    ? data.categorias.flatMap((c) => c.items).filter((i) =>
        `${i.nombre} ${i.detalle}`.toLowerCase().includes(q),
      )
    : data.categorias[cat]?.items || [];

  useEffect(() => {
    if (sheet === "cart") sheetHeadRef.current?.focus();
  }, [sheet]);

  async function generate(value: string) {
    const result = await ai.run(value, () => MENU_PRESET);
    if (!result) return;
    setData(result.data);
    setFromAI(result.ai);
    setCat(0);
    setQuery("");
    setCart({});
    setSheet(null);
    screenRef.current?.scrollTo({ top: 0 });
  }

  function change(id: string, delta: number) {
    setCart((current) => {
      const next = Math.max(0, (current[id] || 0) + delta);
      const copy = { ...current, [id]: next };
      if (!next) delete copy[id];
      return copy;
    });
    if (delta > 0) setBump((b) => b + 1);
  }

  const message = [
    `Hola, ${data.nombre} 👋 Quiero hacer este pedido:`,
    "",
    ...lines.map(
      (l) => `• ${l.qty} × ${l.item.nombre} — ${colones(l.qty * l.item.precio)}`,
    ),
    "",
    `Total: ${colones(total)}`,
    `Entrega: ${entrega === "retiro" ? "Retiro en el local" : "Express (costo según zona)"}`,
    `Nombre: ${nombre.trim() || "—"}`,
    ...(nota.trim() ? [`Nota: ${nota.trim()}`] : []),
  ].join("\n");

  return (
    <div className="ai-demo">
      <div className="ai-side">
        <Generator
          id="ai-menu-input"
          label="¿Qué negocio de comida tenés?"
          placeholder="Ej.: soda en Palmares"
          suggestions={MENU_SUGGESTIONS}
          busy={busy}
          message={ai.message}
          onGenerate={generate}
        />
        <ul className="ai-points">
          <li>La IA arma el menú con categorías, platos y precios en colones.</li>
          <li>Buscá, agregá productos y prepará el pedido como lo haría un cliente.</li>
          <li>El pedido termina en un mensaje de WhatsApp listo para el negocio.</li>
        </ul>
      </div>

      <div className="ai-device" style={accentStyle(data.color)} aria-busy={busy}>
        <SourceBadge ai={fromAI} busy={busy} />
        <div className="ai-screen" ref={screenRef}>
          {busy && <Skeleton />}
          <header className="mn-cover">
            <span className="mn-emoji" aria-hidden="true">
              {data.emoji}
            </span>
            <span>
              <strong className="mn-name">{data.nombre}</strong>
              {data.lema && <small>{data.lema}</small>}
            </span>
          </header>
          <div className="mn-meta">
            <span className="mn-open">Abierto ahora</span>
            <span>Retiro o express</span>
          </div>
          <label className="mn-search">
            <Search size={17} aria-hidden="true" />
            <span className="corp-sr-only">Buscar en el menú</span>
            <input
              type="search"
              value={query}
              placeholder="Buscar en el menú"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          {!q && (
            <div className="mn-cats" role="group" aria-label="Categorías">
              {data.categorias.map((c, index) => (
                <button
                  key={c.nombre + index}
                  type="button"
                  aria-pressed={cat === index}
                  onClick={() => setCat(index)}
                >
                  <span aria-hidden="true">{c.emoji}</span> {c.nombre}
                </button>
              ))}
            </div>
          )}
          <h4 className="mn-section">
            {q ? `Resultados para «${query.trim()}»` : data.categorias[cat]?.nombre}
          </h4>
          <ul className="mn-list" key={`${cat}-${q}-${data.nombre}`}>
            {visible.length === 0 && (
              <li className="mn-empty">No encontramos ese producto.</li>
            )}
            {visible.map((item) => {
              const qty = cart[item.id] || 0;
              return (
                <li key={item.id} className="mn-item">
                  <span className="mn-art" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="mn-info">
                    {item.etiqueta && (
                      <span className="mn-tag" data-tag={item.etiqueta}>
                        {item.etiqueta}
                      </span>
                    )}
                    <strong>{item.nombre}</strong>
                    <small>{item.detalle}</small>
                    <span className="mn-price">{colones(item.precio)}</span>
                  </span>
                  {qty ? (
                    <Stepper
                      name={item.nombre}
                      count={qty}
                      onChange={(d) => change(item.id, d)}
                    />
                  ) : (
                    <button
                      type="button"
                      className="mn-add"
                      onClick={() => change(item.id, 1)}
                      aria-label={`Agregar ${item.nombre} al pedido`}
                    >
                      <Plus size={18} strokeWidth={3} aria-hidden="true" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mn-spacer" />
        </div>

        {count > 0 && !sheet && (
          <button
            type="button"
            className="mn-cartbar"
            onClick={() => setSheet("cart")}
          >
            <span className="mn-cart-icon" key={bump} aria-hidden="true">
              <ShoppingBag size={19} />
              <span>{count}</span>
            </span>
            <span>Ver pedido</span>
            <strong>{colones(total)}</strong>
          </button>
        )}

        {sheet && (
          <div
            className="ai-sheet"
            role="region"
            aria-label={sheet === "cart" ? "Tu pedido" : "Mensaje del pedido"}
            onKeyDown={(event) => event.key === "Escape" && setSheet(null)}
          >
            {sheet === "cart" ? (
              <div className="ai-sheet-inner">
                <div className="ai-sheet-head">
                  <h4 ref={sheetHeadRef} tabIndex={-1}>
                    Tu pedido
                  </h4>
                  <button
                    type="button"
                    className="ai-icon-btn"
                    onClick={() => setSheet(null)}
                    aria-label="Cerrar el pedido"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
                <ul className="ck-lines">
                  {lines.map(({ item, qty }) => (
                    <li key={item.id}>
                      <span aria-hidden="true">{item.emoji}</span>
                      <span className="ck-name">
                        <strong>{item.nombre}</strong>
                        <small>{colones(item.precio * qty)}</small>
                      </span>
                      <Stepper
                        name={item.nombre}
                        count={qty}
                        onChange={(d) => change(item.id, d)}
                      />
                    </li>
                  ))}
                  {lines.length === 0 && (
                    <li className="mn-empty">Tu pedido está vacío.</li>
                  )}
                </ul>
                <fieldset className="ck-delivery">
                  <legend>Entrega</legend>
                  {(
                    [
                      ["retiro", "Retiro en el local"],
                      ["express", "Express"],
                    ] as const
                  ).map(([value, text]) => (
                    <label key={value} className={entrega === value ? "is-on" : ""}>
                      <input
                        type="radio"
                        name="ai-entrega"
                        value={value}
                        checked={entrega === value}
                        onChange={() => setEntrega(value)}
                      />
                      {value === "retiro" ? (
                        <ShoppingBag size={16} aria-hidden="true" />
                      ) : (
                        <Truck size={16} aria-hidden="true" />
                      )}
                      {text}
                    </label>
                  ))}
                </fieldset>
                <label className="ck-field">
                  <span>Tu nombre</span>
                  <input
                    type="text"
                    value={nombre}
                    maxLength={40}
                    autoComplete="off"
                    placeholder="Ej.: Ana"
                    onChange={(event) => setNombre(event.target.value)}
                  />
                </label>
                <label className="ck-field">
                  <span>Nota para el negocio (opcional)</span>
                  <input
                    type="text"
                    value={nota}
                    maxLength={80}
                    autoComplete="off"
                    placeholder="Ej.: sin cebolla"
                    onChange={(event) => setNota(event.target.value)}
                  />
                </label>
                <div className="ck-total">
                  <span>Total</span>
                  <strong>{colones(total)}</strong>
                </div>
                {entrega === "express" && (
                  <p className="ck-hint">El costo del express depende de la zona.</p>
                )}
                <button
                  type="button"
                  className="ai-btn ai-btn-wa"
                  disabled={!count}
                  onClick={() => setSheet("done")}
                >
                  <MessageCircle size={18} aria-hidden="true" /> Preparar
                  pedido por WhatsApp
                </button>
              </div>
            ) : (
              <WhatsAppPreview
                title={data.nombre}
                text={message}
                backLabel="Nuevo pedido"
                onBack={() => {
                  setCart({});
                  setNota("");
                  setSheet(null);
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ===================== 02 · Página comercial ===================== */

const ICONS: Record<string, LucideIcon> = {
  corte: Scissors,
  herramienta: Wrench,
  salud: Stethoscope,
  diente: Smile,
  pesa: Dumbbell,
  mascota: PawPrint,
  auto: Car,
  casa: House,
  belleza: Sparkles,
  estrella: Star,
  reloj: Clock,
  chat: MessageCircle,
  camion: Truck,
  hoja: Leaf,
  camara: Camera,
  libro: BookOpen,
};
const iconFor = (name: string) => ICONS[name] || Star;

const HOURS = ["8:00 a. m.", "10:00 a. m.", "1:30 p. m.", "3:00 p. m.", "4:30 p. m."];

function nextDays() {
  const days: { label: string; full: string }[] = [];
  const date = new Date();
  for (let i = 0; days.length < 5 && i < 10; i++) {
    const d = new Date(date);
    d.setDate(date.getDate() + i);
    if (d.getDay() === 0) continue;
    const full = d.toLocaleDateString("es-CR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    const short = d.toLocaleDateString("es-CR", { weekday: "short", day: "numeric" });
    days.push({ label: i === 0 ? "Hoy" : i === 1 ? "Mañana" : short, full });
  }
  return days;
}

export function WebsiteApp() {
  const ai = useDemoAI<WebData>("web");
  const [data, setData] = useState<WebData>(WEB_PRESET);
  const [fromAI, setFromAI] = useState(false);
  const [service, setService] = useState(0);
  const days = useMemo(nextDays, []);
  const [day, setDay] = useState(0);
  const [hour, setHour] = useState("");
  const [nombre, setNombre] = useState("");
  const [done, setDone] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const busy = ai.status === "loading";
  const Logo = iconFor(data.icono);

  async function generate(value: string) {
    const result = await ai.run(value, () => WEB_PRESET);
    if (!result) return;
    setData(result.data);
    setFromAI(result.ai);
    setService(0);
    setHour("");
    setDone(false);
    screenRef.current?.scrollTo({ top: 0 });
  }

  const selected = data.servicios[service] || data.servicios[0];
  const message = [
    `Hola, ${data.nombre} 👋 Quisiera agendar:`,
    "",
    `• Servicio: ${selected.nombre}`,
    `• Día: ${days[day].full}`,
    `• Hora: ${hour}`,
    `• Nombre: ${nombre.trim() || "—"}`,
    "",
    "¿Me confirman si está disponible? ¡Gracias!",
  ].join("\n");

  return (
    <div className="ai-demo">
      <div className="ai-side">
        <Generator
          id="ai-web-input"
          label="¿Qué negocio de servicios tenés?"
          placeholder="Ej.: barbería en Naranjo"
          suggestions={WEB_SUGGESTIONS}
          busy={busy}
          message={ai.message}
          onGenerate={generate}
        />
        <ul className="ai-points">
          <li>La IA escribe la portada, los servicios y las preguntas frecuentes.</li>
          <li>Probá la agenda: elegí servicio, día y hora.</li>
          <li>La cita termina en un mensaje de WhatsApp listo para confirmar.</li>
        </ul>
      </div>

      <div
        className="ai-device ai-device-web"
        style={accentStyle(data.color)}
        aria-busy={busy}
      >
        <SourceBadge ai={fromAI} busy={busy} />
        <div className="wb-bar" aria-hidden="true">
          <Lock size={12} />
          <span>{data.dominio}.cr</span>
        </div>
        <div className="ai-screen" ref={screenRef}>
          {busy && <Skeleton rows={3} />}
          <div className="wb-nav">
            <span className="wb-logo" aria-hidden="true">
              <Logo size={17} />
            </span>
            <strong>{data.nombre}</strong>
            <MenuIcon size={20} aria-hidden="true" />
          </div>
          <section className="wb-hero">
            <span className="wb-chip">{data.etiqueta}</span>
            <h4>{data.titular}</h4>
            {data.subtitulo && <p>{data.subtitulo}</p>}
            <button
              type="button"
              className="wb-cta"
              onClick={() =>
                bookRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              {data.boton}
            </button>
          </section>

          <h5 className="wb-title">Servicios</h5>
          <ul className="wb-services">
            {data.servicios.map((s) => {
              const Icon = iconFor(s.icono);
              return (
                <li key={s.nombre}>
                  <span className="wb-s-icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <span>
                    <strong>{s.nombre}</strong>
                    <small>{s.detalle}</small>
                    <em>
                      <Clock size={12} aria-hidden="true" /> {s.duracion}
                    </em>
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="wb-book" ref={bookRef}>
            {done && hour ? (
              <WhatsAppPreview
                title={data.nombre}
                text={message}
                backLabel="Agendar otra"
                onBack={() => {
                  setDone(false);
                  setHour("");
                }}
              />
            ) : (
              <>
                <h5 className="wb-title">Agendá en 3 pasos</h5>
                <p className="wb-step">1 · Servicio</p>
                <div className="wb-pills" role="group" aria-label="Servicio">
                  {data.servicios.map((s, index) => (
                    <button
                      key={s.nombre}
                      type="button"
                      aria-pressed={service === index}
                      onClick={() => setService(index)}
                    >
                      {s.nombre}
                    </button>
                  ))}
                </div>
                <p className="wb-step">2 · Día</p>
                <div className="wb-pills" role="group" aria-label="Día">
                  {days.map((d, index) => (
                    <button
                      key={d.full}
                      type="button"
                      aria-pressed={day === index}
                      onClick={() => setDay(index)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                <p className="wb-step">3 · Hora (horarios de ejemplo)</p>
                <div className="wb-pills" role="group" aria-label="Hora">
                  {HOURS.map((h) => (
                    <button
                      key={h}
                      type="button"
                      aria-pressed={hour === h}
                      onClick={() => setHour(h)}
                    >
                      {h}
                    </button>
                  ))}
                </div>
                <label className="ck-field">
                  <span>Tu nombre</span>
                  <input
                    type="text"
                    value={nombre}
                    maxLength={40}
                    autoComplete="off"
                    placeholder="Ej.: Carlos"
                    onChange={(event) => setNombre(event.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="ai-btn ai-btn-wa"
                  disabled={!hour}
                  onClick={() => setDone(true)}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  {hour ? "Solicitar cita por WhatsApp" : "Elegí una hora"}
                </button>
              </>
            )}
          </div>

          {data.preguntas.length > 0 && (
            <>
              <h5 className="wb-title">Preguntas frecuentes</h5>
              <div className="wb-faq">
                {data.preguntas.map((item) => (
                  <details key={item.p}>
                    <summary>
                      {item.p}
                      <ChevronDown size={16} aria-hidden="true" />
                    </summary>
                    <p>{item.r}</p>
                  </details>
                ))}
              </div>
            </>
          )}
          <footer className="wb-foot">
            <strong>{data.nombre}</strong>
            <span>
              <Clock size={13} aria-hidden="true" /> {data.horario}
            </span>
            <small>Sitio de ejemplo · no es un negocio real</small>
          </footer>
        </div>
      </div>
    </div>
  );
}

/* ===================== 03 · Seguimiento con IA ===================== */

type Phase = "idle" | "thinking" | "review" | "sent";

export function FlowApp() {
  const ai = useDemoAI<ReplyData>("reply");
  const [negocio, setNegocio] = useState(REPLY_BUSINESSES[0]);
  const [text, setText] = useState("");
  const [incoming, setIncoming] = useState<{ text: string; time: string } | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [data, setData] = useState<ReplyData | null>(null);
  const [fromAI, setFromAI] = useState(false);
  const [draft, setDraft] = useState("");
  const [log, setLog] = useState<{ time: string; text: string }[]>([]);
  const screenRef = useRef<HTMLDivElement>(null);
  const busy = phase === "thinking";

  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [phase, data]);

  const addLog = (entry: string) =>
    setLog((current) => [...current, { time: nowTime(), text: entry }]);

  async function send(value: string) {
    const message = value.trim();
    if (message.length < 3 || busy) return;
    setIncoming({ text: message, time: nowTime() });
    setData(null);
    setPhase("thinking");
    setLog([{ time: nowTime(), text: "Entró un mensaje nuevo" }]);
    setText("");
    const result = await ai.run(
      message,
      () => replyFallback(message, negocio),
      negocio,
    );
    if (!result) {
      setPhase("idle");
      setIncoming(null);
      setLog([]);
      return;
    }
    setData(result.data);
    setFromAI(result.ai);
    setDraft(result.data.respuesta);
    setPhase("review");
    addLog(`Clasificado: ${result.data.intencion} · urgencia ${result.data.urgencia.toLowerCase()}`);
    addLog("Borrador listo para revisión");
  }

  const steps = ["Recibido", "Clasificado", "Borrador", "Revisado"];
  const reached =
    phase === "idle" ? 0 : phase === "thinking" ? 1 : phase === "review" ? 3 : 4;
  const pending = (draft.match(/\[[^\]]+\]/g) || []).length;

  return (
    <div className="ai-demo">
      <div className="ai-side">
        <form
          className="ai-gen"
          onSubmit={(event) => {
            event.preventDefault();
            send(text);
          }}
        >
          <span className="ai-gen-label" id="ai-flow-biz">
            Elegí el negocio
          </span>
          <div className="ai-gen-chips" role="group" aria-labelledby="ai-flow-biz">
            {REPLY_BUSINESSES.map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={negocio === b}
                onClick={() => setNegocio(b)}
              >
                {b}
              </button>
            ))}
          </div>
          <label className="ai-gen-label" htmlFor="ai-flow-input">
            Escribí como si fueras cliente
          </label>
          <textarea
            id="ai-flow-input"
            rows={3}
            maxLength={300}
            value={text}
            placeholder="Ej.: ¿cuánto cuesta y tienen espacio el sábado?"
            onChange={(event) => setText(event.target.value)}
          />
          <button
            type="submit"
            className="ai-gen-go"
            disabled={busy || text.trim().length < 3}
          >
            {busy ? (
              <Loader2 size={18} className="ai-spin" aria-hidden="true" />
            ) : (
              <Send size={18} aria-hidden="true" />
            )}
            {busy ? "Analizando…" : "Enviar mensaje"}
          </button>
          <div className="ai-gen-chips" role="group" aria-label="Mensajes de ejemplo">
            {REPLY_SUGGESTIONS.map((s) => (
              <button key={s} type="button" disabled={busy} onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>
          <p className="ai-gen-status" role="status">
            {ai.message}
          </p>
        </form>
        <ul className="ai-points">
          <li>La IA entiende qué pide el cliente y qué tan urgente es.</li>
          <li>Prepara un borrador sin inventar precios ni horarios.</li>
          <li>Una persona lo revisa, lo completa y lo aprueba.</li>
        </ul>
      </div>

      <div className="ai-device ai-device-flow" aria-busy={busy}>
        <SourceBadge ai={fromAI} busy={busy} />
        <div className="fl-head">
          <span className="fl-avatar" aria-hidden="true">
            <Inbox size={17} />
          </span>
          <span>
            <strong>Bandeja · {negocio} de ejemplo</strong>
            <small>Asistente con revisión humana</small>
          </span>
        </div>
        <ol className="fl-steps" aria-label="Avance del mensaje">
          {steps.map((s, index) => (
            <li key={s} className={index < reached ? "is-done" : ""}>
              <span aria-hidden="true">
                {index < reached ? <Check size={12} strokeWidth={3} /> : index + 1}
              </span>
              {s}
              <span className="corp-sr-only">
                {index < reached ? " (listo)" : " (pendiente)"}
              </span>
            </li>
          ))}
        </ol>
        <div className="ai-screen fl-screen" ref={screenRef}>
          {!incoming && (
            <div className="fl-empty">
              <MessageCircle size={28} aria-hidden="true" />
              <p>
                Escribí un mensaje como cliente o tocá un ejemplo. La IA lo
                analiza y prepara la respuesta.
              </p>
            </div>
          )}
          {incoming && (
            <p className="fl-in">
              {incoming.text}
              <span className="ai-wa-time">{incoming.time}</span>
            </p>
          )}
          {busy && (
            <p className="fl-typing" aria-label="La IA está analizando">
              <i />
              <i />
              <i />
            </p>
          )}
          {data && (
            <div className="fl-card">
              <div className="fl-badges">
                <span className="fl-badge">{data.intencion}</span>
                <span className="fl-badge" data-urgency={data.urgencia}>
                  Urgencia {data.urgencia.toLowerCase()}
                </span>
              </div>
              {data.resumen && <p className="fl-summary">{data.resumen}</p>}
              {data.faltan.length > 0 && (
                <div className="fl-missing">
                  <strong>El negocio debe confirmar:</strong>
                  <ul>
                    {data.faltan.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              {data.siguiente && (
                <p className="fl-next">
                  Siguiente paso: {data.siguiente}
                </p>
              )}
            </div>
          )}
          {phase === "review" && (
            <div className="fl-draft">
              <label htmlFor="ai-flow-draft">Borrador de respuesta (editable)</label>
              <textarea
                id="ai-flow-draft"
                rows={5}
                value={draft}
                maxLength={600}
                onChange={(event) => setDraft(event.target.value)}
              />
              <p className={`fl-hint${pending ? " is-warn" : ""}`}>
                {pending
                  ? `Completá ${pending === 1 ? "el dato" : `los ${pending} datos`} entre [corchetes] antes de enviar.`
                  : "Listo para aprobar."}
              </p>
              <div className="fl-actions">
                <button
                  type="button"
                  className="ai-btn ai-btn-ghost"
                  onClick={() => incoming && send(incoming.text)}
                >
                  <RotateCcw size={16} aria-hidden="true" /> Regenerar
                </button>
                <button
                  type="button"
                  className="ai-btn"
                  onClick={() => {
                    setPhase("sent");
                    addLog("Una persona aprobó y respondió (simulado)");
                  }}
                >
                  <Check size={16} aria-hidden="true" /> Aprobar y responder
                </button>
              </div>
            </div>
          )}
          {phase === "sent" && (
            <p className="fl-out">
              {draft}
              <span className="ai-wa-time">
                {nowTime()} · simulado, no se envía{" "}
                <CheckCheck size={14} aria-hidden="true" />
              </span>
            </p>
          )}
          {log.length > 0 && (
            <ul className="fl-log" aria-label="Historial">
              {log.map((entry, index) => (
                <li key={index}>
                  <span>{entry.time}</span>
                  {entry.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
