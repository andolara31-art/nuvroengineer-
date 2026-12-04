import "./how-we-work.css";

const steps = [
  {
    title: "Conversamos",
    body: "Nos contás cómo trabajás y qué necesitás resolver. Sin costo y sin compromiso.",
  },
  {
    title: "Propuesta por escrito",
    body: "Acordamos qué vamos a construir, qué incluye, cuánto cuesta y en cuánto tiempo. Todo antes de empezar.",
  },
  {
    title: "Entregamos",
    body: "Con el anticipo y los materiales confirmados, construimos y revisamos con vos. Te explicamos el uso e incluimos 30 días de soporte.",
  },
];

export default function HowWeWork() {
  return (
    <section
      className="n-section n-how"
      id="proceso"
      aria-labelledby="how-title"
    >
      <div className="n-wrap">
        <div className="n-section-head">
          <div>
            <p className="n-kicker">Cómo trabajamos</p>
            <h2 id="how-title">
              Claro desde la <span className="b">primera conversación.</span>
            </h2>
          </div>
          <p>
            Te explicamos todo en palabras simples.{" "}
            <a className="n-link" href="/politicas-de-servicio">
              Leé las políticas de servicio
            </a>
          </p>
        </div>
        <ol className="n-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="n-steps-n" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
