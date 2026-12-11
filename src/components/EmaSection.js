import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./EmaSection.css";

const showcaseItems = [
  {
    id: "ventas",
    tabLabel: "Resumen de ventas",
    icon: "bx-bar-chart-alt-2",
    topLabel: "Ema · Análisis de ventas",
    src: "/assets/img/ema/ema-resumen-ventas-contado.webp",
    width: 416,
    height: 647,
    alt: "Conversación real con Ema mostrando el resumen de ventas de contado, facturas y ticket promedio en ProVenta",
    caption: "Consulta ventas, cantidad de facturas y ticket promedio en lenguaje natural.",
  },
  {
    id: "inventario",
    tabLabel: "Stock por agotarse",
    icon: "bx-package",
    topLabel: "Ema · Control de inventario",
    src: "/assets/img/ema/ema-productos-por-agotarse.webp",
    width: 420,
    height: 430,
    alt: "Ema respondiendo cuáles productos tienen existencias bajas y están por agotarse en el inventario de ProVenta",
    caption: "Detecta productos con existencias bajas antes de perder ventas.",
  },
  {
    id: "clientes",
    tabLabel: "Ranking de clientes",
    icon: "bx-user-check",
    topLabel: "Ema · Resultados por cliente",
    src: "/assets/img/ema/ema-clientes-mayor-facturacion.webp",
    width: 414,
    height: 649,
    alt: "Ema generando el ranking de clientes por monto de compra en ProVenta",
    caption: "Identifica qué clientes impulsan más tu facturación por período.",
  },
  {
    id: "historial",
    tabLabel: "Contexto e historial",
    icon: "bx-history",
    topLabel: "Ema · Conversaciones guardadas",
    src: "/assets/img/ema/ema-historial-conversaciones.webp",
    width: 419,
    height: 335,
    alt: "Historial de conversaciones de Ema dentro del Dashboard de ProVenta",
    caption: "Retoma conversaciones anteriores manteniendo el contexto de tu módulo.",
  },
  {
    id: "dashboard",
    tabLabel: "Integrada en ProVenta",
    icon: "bx-layout",
    topLabel: "ProVenta · Acceso directo a Ema",
    src: "/assets/img/ema/ema-dashboard-proventa.webp",
    width: 1024,
    height: 710,
    alt: "Dashboard principal de ProVenta con el acceso directo a Ema en la esquina inferior derecha",
    caption: "Siempre disponible dentro de ProVenta mientras facturas o gestionas tu negocio.",
  },
];

const capabilities = [
  {
    icon: "bx-line-chart",
    title: "Conoce tu negocio",
    description:
      "Consulta tus ventas, ganancias, gastos, inventario y cuentas por cobrar utilizando lenguaje natural.",
    status: "En producción",
    soon: false,
  },
  {
    icon: "bx-layer",
    title: "Te ayuda según lo que estés haciendo",
    description:
      "Si estás facturando, revisando inventario o viendo tus ventas, Ema sabe en qué pantalla estás y te ayuda justo con eso.",
    status: "En producción",
    soon: false,
  },
  {
    icon: "bx-bolt-circle",
    title: "Ejecuta acciones por ti",
    description:
      "Simplifica tareas operativas, configuraciones y procesos dentro de ProVenta, respetando tus permisos.",
    status: "Próximamente",
    soon: true,
  },
  {
    icon: "bx-bulb",
    title: "Te ayuda a tomar decisiones",
    description:
      "Identifica tendencias, oportunidades y situaciones que requieren tu atención.",
    status: "En producción",
    soon: false,
  },
  {
    icon: "bx-message-square-detail",
    title: "Aprende de tus conversaciones",
    description:
      "Mantiene el contexto de las conversaciones para ofrecer una experiencia más personalizada.",
    status: "En producción",
    soon: false,
  },
  {
    icon: "bx-compass",
    title: "Te acompaña desde el primer día",
    description:
      "Te orienta en el uso de ProVenta, desde la creación de tu primer producto hasta la emisión de tu primera factura.",
    status: "En producción",
    soon: false,
  },
];

const promptExamples = [
  {
    text: "Ema, ¿cuánto gané este mes?",
    targetShowcaseId: "ventas",
    soon: false,
  },
  {
    text: "¿Cuáles son mis productos más rentables?",
    targetShowcaseId: "ventas",
    soon: false,
  },
  {
    text: "¿Qué clientes tienen facturas vencidas?",
    targetShowcaseId: "clientes",
    soon: false,
  },
  {
    text: "¿Cómo puedo crear un combo?",
    targetShowcaseId: "dashboard",
    soon: false,
  },
  {
    text: "¿Qué productos están próximos a agotarse?",
    targetShowcaseId: "inventario",
    soon: false,
  },
  {
    text: "Ayúdame a configurar mi impresora.",
    targetShowcaseId: "dashboard",
    soon: true,
  },
];

function EmaSection({ headingAs = "h2", showPageLink = true }) {
  const [activeShowcaseId, setActiveShowcaseId] = useState("ventas");
  const [selectedPrompt, setSelectedPrompt] = useState(promptExamples[0].text);

  const MainHeading = headingAs === "h1" ? "h1" : "h2";
  const SubHeading = headingAs === "h1" ? "h2" : "h3";
  const CardHeading = headingAs === "h1" ? "h3" : "h4";

  const activeShowcase =
    showcaseItems.find((item) => item.id === activeShowcaseId) || showcaseItems[0];

  const handlePromptClick = (prompt) => {
    setSelectedPrompt(prompt.text);
    setActiveShowcaseId(prompt.targetShowcaseId);
  };

  return (
    <section
      id="ema"
      className="ema-section"
      aria-labelledby="ema-main-title"
    >
      <div className="ema-grid-bg" aria-hidden="true"></div>
      <div className="ema-orb ema-orb-1" aria-hidden="true"></div>
      <div className="ema-orb ema-orb-2" aria-hidden="true"></div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* 1. Hero / Intro + Real Screenshot Showcase */}
        <div className="row align-items-center g-4 g-lg-5 mb-5 pb-lg-3">
          <div className="col-lg-6">
            <div className="ema-badge-new mb-3">
              <span className="ema-badge-pill">NUEVO</span>
              <span>Asistente IA integrado en ProVenta</span>
            </div>

            <MainHeading id="ema-main-title" className="ema-title mb-3">
              Conoce a <span className="ema-gradient-text">Ema</span>. Tu negocio, ahora más inteligente.
            </MainHeading>

            <p className="fs-lg text-light opacity-75 mb-4" style={{ maxWidth: "580px" }}>
              Una inteligencia artificial que entiende tu negocio, responde tus preguntas, analiza tus resultados y te ayuda a realizar tareas dentro de ProVenta. Todo utilizando lenguaje natural.
            </p>

            <div className="ema-slogan mb-4">
              <i className="bi bi-stars fs-5" aria-hidden="true"></i>
              <span>Menos tareas. Más decisiones inteligentes.</span>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-3 mt-2">
              <a
                href="https://app.proventa.do/#/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg ema-btn-primary px-4 py-3 d-inline-flex align-items-center"
              >
                <i className="bx bx-rocket fs-5 me-2" aria-hidden="true"></i>
                Comienza gratis
              </a>
              {showPageLink && (
                <Link
                  to="/ema/"
                  className="btn btn-lg btn-outline-light border-opacity-25 px-4 py-3 d-inline-flex align-items-center"
                  style={{ borderRadius: "12px" }}
                >
                  Explorar Ema a fondo
                  <i className="bx bx-right-arrow-alt fs-5 ms-2" aria-hidden="true"></i>
                </Link>
              )}
            </div>
            <p className="small text-light opacity-60 mt-3 mb-0">
              <i className="bx bx-gift me-1 text-info" aria-hidden="true"></i>
              Prueba Ema con 15 consultas gratuitas.
            </p>
          </div>

          <div className="col-lg-6">
            <div className="ema-showcase-card">
              <div className="ema-showcase-topbar">
                <div className="ema-showcase-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="ema-showcase-label">{activeShowcase.topLabel}</span>
                <span className="ema-status-pill ema-status-live">Captura real</span>
              </div>

              <div className="ema-showcase-stage">
                <img
                  key={activeShowcase.id}
                  src={activeShowcase.src}
                  width={activeShowcase.width}
                  height={activeShowcase.height}
                  alt={activeShowcase.alt}
                  loading="lazy"
                  decoding="async"
                  className="ema-showcase-img"
                />
              </div>

              <p className="small text-light opacity-75 text-center mt-3 mb-2">
                {activeShowcase.caption}
              </p>

              <div className="ema-showcase-tabs justify-content-center" role="tablist" aria-label="Vistas reales de Ema en ProVenta">
                {showcaseItems.map((item) => {
                  const isActive = item.id === activeShowcase.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveShowcaseId(item.id)}
                      className={`ema-tab-btn ${isActive ? "active" : ""}`}
                    >
                      <i className={`bx ${item.icon}`} aria-hidden="true"></i>
                      <span>{item.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Capacidades de Ema */}
        <div className="mb-5 pb-lg-3">
          <div className="text-center mx-auto mb-4 mb-lg-5" style={{ maxWidth: "740px" }}>
            <span className="ema-badge-new mb-3">Capacidades de Ema</span>
            <SubHeading className="display-6 fw-bold text-white mb-2">
              Un asistente diseñado para la operación diaria de tu empresa
            </SubHeading>
            <p className="text-light opacity-70 mb-0">
              Consulta información clave, recibe contexto según el módulo donde trabajas y agiliza tu gestión sin curvas de aprendizaje.
            </p>
          </div>

          <div className="row g-3 g-lg-4">
            {capabilities.map((cap) => (
              <div className="col-md-6 col-lg-4" key={cap.title}>
                <article className="ema-cap-card d-flex flex-column">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="ema-cap-icon">
                      <i className={`bx ${cap.icon}`} aria-hidden="true"></i>
                    </div>
                    <span
                      className={`ema-status-pill ${
                        cap.soon ? "ema-status-soon" : "ema-status-live"
                      }`}
                    >
                      {cap.status}
                    </span>
                  </div>
                  <CardHeading className="h5 text-white fw-bold mb-2">
                    {cap.title}
                  </CardHeading>
                  <p className="text-light opacity-75 mb-0 small" style={{ lineHeight: 1.6 }}>
                    {cap.description}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Ejemplos de interacción: Solo tienes que preguntarle */}
        <div className="ema-prompts-box mb-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-5">
              <span className="ema-badge-new mb-3">Lenguaje natural</span>
              <SubHeading className="h2 fw-bold text-white mb-3">
                Solo tienes que preguntarle
              </SubHeading>
              <p className="text-light opacity-75 mb-3">
                Haz clic en cualquiera de estas preguntas para ver cómo Ema se integra con los datos y módulos de ProVenta.
              </p>
              <p className="small text-light opacity-60 mb-0">
                Las funciones marcadas como <span className="text-warning fw-semibold">Próximamente</span> están en despliegue progresivo; las consultas de análisis, inventario, clientes y guías ya operan en la plataforma.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="row g-2 g-sm-3">
                {promptExamples.map((prompt) => {
                  const isSelected = selectedPrompt === prompt.text;
                  return (
                    <div className="col-md-6" key={prompt.text}>
                      <button
                        type="button"
                        onClick={() => handlePromptClick(prompt)}
                        className={`ema-prompt-item ${isSelected ? "active" : ""}`}
                      >
                        <span className="ema-prompt-left">
                          <i className="bx bx-message-rounded-dots" aria-hidden="true"></i>
                          <span className="small">{prompt.text}</span>
                        </span>
                        {prompt.soon && (
                          <span className="ema-status-pill ema-status-soon flex-shrink-0">
                            Próximamente
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Llamado a la acción */}
        <div className="ema-cta-box text-center">
          <div className="mx-auto" style={{ maxWidth: "700px" }}>
            <SubHeading className="display-6 fw-bold text-white mb-3">
              El futuro de la gestión de tu negocio comienza con Ema.
            </SubHeading>
            <p className="fs-lg text-light opacity-75 mb-4">
              Descubre una nueva forma de administrar tu empresa con ProVenta e inteligencia artificial.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a
                href="https://app.proventa.do/#/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg ema-btn-primary px-5 py-3 d-inline-flex align-items-center"
              >
                <i className="bx bx-globe fs-5 me-2" aria-hidden="true"></i>
                Comienza gratis.
              </a>
              <Link
                to="/registro/"
                className="btn btn-lg btn-outline-light border-opacity-25 px-4 py-3"
                style={{ borderRadius: "12px" }}
              >
                Ver opciones de inicio
              </Link>
            </div>
            <p className="small text-light opacity-75 mt-3 mb-0 fw-medium">
              Prueba Ema con 15 consultas gratuitas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EmaSection;
