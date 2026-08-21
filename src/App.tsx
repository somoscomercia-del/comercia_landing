import './App.css'

const businessTypes = [
  'Abarrotes',
  'Tiendas',
  'Ropa',
  'Ferreterias',
  'Refaccionarias',
  'Distribuidores',
  'Mayoreo',
  'Comercio local',
]

const steps = [
  {
    number: '01',
    title: 'Sube tus datos',
    description:
      'Carga archivos de ventas, inventario, compras o productos desde Excel, CSV o exportaciones de tu sistema.',
  },
  {
    number: '02',
    title: 'ComercIA analiza tu negocio',
    description:
      'Encuentra cambios en ventas, productos clave, riesgos de inventario y oportunidades para mejorar caja.',
  },
  {
    number: '03',
    title: 'Recibe acciones claras',
    description:
      'Obtienes hallazgos faciles de entender y recomendaciones concretas sobre que conviene mover primero.',
  },
]

const signals = [
  'Este producto lleva semanas sin venderse.',
  'Tus ventas aumentaron respecto al mes pasado.',
  'Tienes demasiado inventario de este producto.',
  'Estos productos generan gran parte de tus ventas.',
  'Tu margen esta disminuyendo.',
  'Considera reducir tu proxima compra de este producto.',
]

const benefits = [
  'Toma decisiones con datos sin volverte analista.',
  'Detecta problemas antes de que se conviertan en dinero detenido.',
  'Entiende mejor que esta pasando con tus ventas y tus productos.',
  'Optimiza tu inventario con base en movimiento real.',
  'Aprovecha informacion que tu negocio ya genera todos los dias.',
  'No necesitas cambiar la forma en que operas para empezar.',
]

const faqs = [
  {
    question: 'Necesito saber de tecnologia o analisis de datos?',
    answer:
      'No. ComercIA esta pensada para duenos y equipos que quieren respuestas claras, no reportes complicados.',
  },
  {
    question: 'Que archivos puedo subir?',
    answer:
      'Ventas, inventario, compras y productos. Puede trabajar con archivos exportados desde POS, Excel, CSV u otras herramientas administrativas.',
  },
  {
    question: 'ComercIA reemplaza mi sistema de ventas?',
    answer:
      'No. Se apoya en la informacion que ya genera tu negocio para ayudarte a entenderla mejor y tomar mejores decisiones.',
  },
  {
    question: 'Necesito cambiar la forma en que manejo mi negocio?',
    answer:
      'Tampoco. La idea es empezar con lo que hoy ya usas y convertir esos datos en claridad operativa.',
  },
  {
    question: 'Ya esta disponible para cualquier negocio?',
    answer:
      'Todavia no. Hoy estamos en beta cerrada con un grupo limitado de negocios para pulir la experiencia antes del lanzamiento publico.',
  },
  {
    question: 'Mis datos estan protegidos?',
    answer:
      'Si. ComercIA trabaja sobre archivos y datos del negocio con una arquitectura pensada para control, persistencia y acceso autenticado.',
  },
]

const mailtoHref =
  'mailto:somoscomercia@gmail.com?subject=Solicitar%20acceso%20a%20la%20beta%20de%20ComercIA&body=Hola%20equipo%20de%20ComercIA,%0A%0AQuiero%20solicitar%20acceso%20a%20la%20beta.%0A%0ANombre%20del%20negocio:%0AGiro:%0ACiudad:%0ANumero%20de%20sucursales:%0AQue%20quiero%20entender%20mejor%20de%20mi%20negocio:%0A'

const siteBase = import.meta.env.BASE_URL

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Ir al inicio de ComercIA">
          <img src={`${siteBase}brand/logo.png`} alt="Logo de ComercIA" />
          <span>ComercIA</span>
        </a>
        <div className="topbar-actions">
          <span className="beta-pill">Beta cerrada 2026</span>
          <a className="button button-primary button-small" href={mailtoHref}>
            Solicitar acceso
          </a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero section">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Tu gerente digital para entender ventas, inventario y decisiones
            </div>
            <h1>
              Tus datos ya tienen respuestas. <span>ComercIA</span> te dice que
              esta pasando y que hacer.
            </h1>
            <p className="hero-text">
              Sube tus ventas, inventario, compras o productos. ComercIA analiza
              tu negocio y convierte numeros en decisiones claras, sin pedirte
              que hables como analista.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={mailtoHref}>
                Probar ComercIA
              </a>
              <a className="button button-secondary" href="#como-funciona">
                Ver como funciona
              </a>
            </div>
            <ul
              className="hero-proof"
              aria-label="Tipos de informacion que analiza ComercIA"
            >
              <li>Ventas</li>
              <li>Inventario</li>
              <li>Compras</li>
              <li>Productos</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hero-card hero-card-main">
              <div className="hero-card-header">
                <div>
                  <p className="kicker">Resumen del negocio</p>
                  <h2>Lo importante hoy</h2>
                </div>
                <span className="status-chip">Actualizado</span>
              </div>

              <div className="metric-strip">
                <article>
                  <strong>+18%</strong>
                  <span>Ventas vs mes pasado</span>
                </article>
                <article>
                  <strong>4</strong>
                  <span>Productos urgentes</span>
                </article>
                <article>
                  <strong>12 dias</strong>
                  <span>Inventario sin rotacion</span>
                </article>
              </div>

              <div className="insight-board">
                <div className="insight-card warning">
                  <span className="insight-label">Oportunidad</span>
                  <p>
                    Tus productos estrella estan vendiendo mas rapido que tu
                    reposicion.
                  </p>
                </div>
                <div className="insight-card calm">
                  <span className="insight-label">Atencion</span>
                  <p>
                    Hay inventario detenido que puede inmovilizar dinero este
                    mes.
                  </p>
                </div>
              </div>

              <div className="decision-panel">
                <div>
                  <span className="panel-label">Siguiente accion</span>
                  <p>
                    Prioriza recompra en 3 productos y reduce la proxima compra
                    en 2 lineas lentas.
                  </p>
                </div>
                <a className="mini-link" href="#beta">
                  Quiero esto
                </a>
              </div>
            </div>

            <div className="hero-float hero-float-left">
              <img
                src={`${siteBase}brand/mascota-archivo.png`}
                alt="Mascota de ComercIA con un archivo"
              />
              <div>
                <strong>Sube tus archivos</strong>
                <span>Excel, CSV o exportaciones de tu sistema</span>
              </div>
            </div>

            <div className="hero-float hero-float-right">
              <img
                src={`${siteBase}brand/mascota-checklist.png`}
                alt="Mascota de ComercIA revisando resultados"
              />
              <div>
                <strong>Recibe hallazgos claros</strong>
                <span>Que vender, que cuidar y donde actuar primero</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section narrative-band">
          <p>
            ComercIA no te entrega solo graficas. Te ayuda a responder preguntas
            concretas sobre dinero, inventario, productos y decisiones.
          </p>
        </section>

        <section className="section" id="como-funciona">
          <div className="section-heading">
            <span className="section-tag">Como funciona</span>
            <h2>Entra rapido, entiende rapido, decide rapido.</h2>
            <p>
              Disenada para que un dueno de negocio entienda el valor en menos
              de 10 segundos y pueda actuar sin friccion.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="detecciones">
          <div className="section-heading">
            <span className="section-tag">Que puede detectar</span>
            <h2>Ejemplos que se sienten como decisiones reales.</h2>
            <p>
              La idea es simple: que al leer esto, cualquier negocio imagine de
              inmediato lo que podria descubrir en sus propios datos.
            </p>
          </div>
          <div className="signals-grid">
            {signals.map((signal) => (
              <article className="signal-card" key={signal}>
                <span className="signal-badge">Insight</span>
                <p>{signal}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section benefits-section">
          <div className="benefits-layout">
            <div className="benefits-copy">
              <span className="section-tag">Beneficios</span>
              <h2>Menos intuicion a ciegas. Mas claridad para mover el negocio.</h2>
              <p>
                ComercIA esta hecha para negocios que ya generan informacion,
                pero todavia no la convierten en decisiones utiles del dia a
                dia.
              </p>
              <ul className="benefits-list">
                {benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>

            <aside className="benefits-visual">
              <img
                src={`${siteBase}brand/mascota-normal.png`}
                alt="Mascota de ComercIA"
                className="benefits-mascot"
              />
              <div className="focus-card">
                <span className="panel-label">Lo que ganas</span>
                <ul>
                  <li>Mas control sobre ventas e inventario</li>
                  <li>Menos dinero detenido en producto lento</li>
                  <li>Mas confianza para decidir que mover primero</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="section section-alt" id="para-quien">
          <div className="section-heading">
            <span className="section-tag">Para quien es</span>
            <h2>
              Especialmente util para negocios que venden y administran
              inventario.
            </h2>
            <p>
              Funciona muy bien para tiendas, abarrotes, ropa, ferreterias,
              refaccionarias, distribuidores y otros comercios con operacion
              diaria. No esta limitada a un solo giro.
            </p>
          </div>
          <div className="business-grid">
            {businessTypes.map((type) => (
              <span className="business-chip" key={type}>
                {type}
              </span>
            ))}
          </div>
        </section>

        <section className="section beta-section" id="beta">
          <div className="beta-copy">
            <span className="section-tag">Beta cerrada</span>
            <h2>Se de los primeros en probar ComercIA.</h2>
            <p>
              Estamos trabajando con un grupo limitado de negocios antes del
              lanzamiento publico. Si quieres participar como tester, este es el
              mejor momento para entrar.
            </p>
            <div className="beta-points">
              <div>
                <strong>Ideal si hoy ya exportas archivos</strong>
                <span>
                  y quieres entender mejor ventas, inventario y compras.
                </span>
              </div>
              <div>
                <strong>Ideal si no eres tecnico</strong>
                <span>
                  pero quieres decisiones mas claras sin depender de reportes
                  complejos.
                </span>
              </div>
            </div>
            <a className="button button-primary" href={mailtoHref}>
              Solicitar acceso a la beta
            </a>
          </div>

          <div className="beta-card">
            <img
              src={`${siteBase}brand/mascota-celebrando.png`}
              alt="Mascota de ComercIA celebrando"
            />
            <div className="beta-card-content">
              <span className="panel-label">Que incluir en tu correo</span>
              <ol>
                <li>Nombre del negocio y giro.</li>
                <li>Ciudad y numero de sucursales.</li>
                <li>Que te gustaria entender mejor de tu operacion.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-heading">
            <span className="section-tag">FAQ</span>
            <h2>Respuestas claras para empezar con confianza.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section closing-section">
          <div className="closing-card">
            <div>
              <span className="section-tag">Listo para probar?</span>
              <h2>
                Convierte tus archivos en decisiones mas claras para tu negocio.
              </h2>
              <p>
                Si ya generas datos, ya tienes una base para entender mejor tu
                operacion. ComercIA te ayuda a leerla y actuar.
              </p>
            </div>
            <a className="button button-primary" href={mailtoHref}>
              Probar ComercIA
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>ComercIA, decisiones claras para negocios reales.</span>
        <nav aria-label="Enlaces legales">
          <a href={`${siteBase}politica-de-privacidad.html`}>
            Politica de privacidad
          </a>
          <a href={`${siteBase}terminos-y-condiciones.html`}>
            Terminos y condiciones
          </a>
        </nav>
      </footer>
    </div>
  )
}

export default App
