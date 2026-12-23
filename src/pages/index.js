import "../App.css";
import { useEffect, useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import ShareButton from "../components/buttons/share-button";
import WhatsAppButton from "../components/buttons/whats-app-button";
import { Link, useNavigate } from "react-router-dom";
import AndroidBanner from "../components/AndroidBanner";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LandingRedesign from "../components/LandingRedesign";
import LandingConversion, { faqItems } from "../components/LandingConversion";
import EmaSection from "../components/EmaSection";

const coreNeeds = [
  {
    icon: "bx bx-receipt",
    color: "#60a5fa",
    title: "Facturación",
    description: "Facturas, cotizaciones, conduces y comprobantes listos para imprimir o enviar por WhatsApp.",
    linkLabel: "Ver modalidades",
    to: "#pos-inteligente",
    external: false,
  },
  {
    icon: "bx bx-store-alt",
    color: "#38bdf8",
    title: "Punto de venta",
    description: "Rapidez de cobro, código de barras, teclas rápidas y operación de caja por turno.",
    linkLabel: "Conocer el POS",
    to: "/pos/",
    external: false,
  },
  {
    icon: "bx bx-package",
    color: "#34d399",
    title: "Inventario",
    description: "Existencias actualizadas con cada venta, kardex, costos, variantes y reportes de rentabilidad.",
    linkLabel: "Ver inventario",
    to: "/funcionalidades/inventario/",
    external: false,
  },
  {
    icon: "bx bx-check-shield",
    color: "#22c55e",
    title: "Facturación electrónica",
    description: "Integración con la DGII para emitir y dar seguimiento a comprobantes fiscales electrónicos e-CF.",
    linkLabel: "Ver facturación e-CF",
    to: "/funcionalidades/facturacion-electronica/",
    external: false,
  },
  {
    icon: "bx bx-buildings",
    color: "#f59e0b",
    title: "Negocios",
    description: "Adaptado a colmados, ferreterías, salones, farmacias, talleres y distribuidoras en RD.",
    linkLabel: "Ver sectores",
    to: "#sectores",
    external: false,
  },
  {
    icon: "bi bi-stars",
    color: "#a78bfa",
    title: "Ema",
    description: "Consultas inteligentes sobre tus ventas, inventario, clientes y rentabilidad en lenguaje natural.",
    linkLabel: "Conocer a Ema",
    to: "#ema",
    external: false,
  },
];

function Index() {
  const navigate = useNavigate();
  const helmetContext = {};
  const [appUrl, setAppUrl] = useState(
    "https://files.proventa.do/downloads/ProVentaSetup.exe",
  );

  const heroImages = [
    "/assets/img/post-facturacion-claro.png",
    "/assets/img/pantalla_facturacion_claro.png",
    "/assets/img/facturacion_teclas_rapidas_pos.png",
    "/assets/img/kiosko/kiosko-pos-tablet.png"
  ];
  const heroImageLabels = ["Panel de facturación", "Punto de venta", "Teclas rápidas", "ProVenta Kiosko"];
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    const fetchVersion = async () => {
      try {
        const response = await fetch("https://core.proventa.do/api/version");
        if (!response.ok) {
          throw new Error("Error al obtener la versión");
        }
        const data = await response.json();
        if (typeof data.url_down === "string" && data.url_down.includes("files.proventa.do")) {
          setAppUrl(data.url_down);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchVersion();
  }, []);

  const download = async (e) => {
    e.preventDefault();
    try {
      document.getElementById("my_download").click();
    } catch { }
  };

  return (
    <HelmetProvider context={helmetContext}>
      <Helmet>
        <title>Sistema de Facturación, POS e Inventario en RD | ProVenta</title>
        <meta
          name="description"
          content="Administra tus ventas, inventario y facturación electrónica DGII con ProVenta. Disponible en Windows, Android y web. Prueba gratis por 15 días."
        />
        <meta
          name="keywords"
          content="sistema de facturación, sistema POS, control de inventario, facturación electrónica DGII, punto de venta, software de facturación República Dominicana, ProVenta, Ema"
        />
        <meta name="author" content="Isidro Calderon Abreu" />
        <link rel="canonical" href="https://www.proventa.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Sistema de Facturación, POS e Inventario en RD | ProVenta" />
        <meta property="og:description" content="Administra tus ventas, inventario y facturación electrónica DGII con ProVenta. Disponible en Windows, Android y web. Prueba gratis por 15 días." />
        <meta property="og:url" content="https://www.proventa.app/" />
        <meta property="og:image" content="https://www.proventa.app/assets/img/post-facturacion-claro.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "ProVenta",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Windows, Android, Web",
          url: "https://www.proventa.app/",
          description: "Administra tus ventas, inventario y facturación electrónica DGII con ProVenta. Disponible en Windows, Android y web.",
          offers: {
            "@type": "Offer",
            price: "1000",
            priceCurrency: "DOP",
          },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        })}</script>
      </Helmet>

      <div className="App">
        <main className="page-wrapper" id="top">
          <Header />
          <section
            className="home-hero dark-mode bg-dark position-relative overflow-hidden"
            style={{
              minHeight: "85vh",
              display: "flex",
              alignItems: "center",
              background: "radial-gradient(circle at 10% 20%, rgba(0, 102, 255, 0.15) 0%, rgba(0, 0, 0, 0) 40%), radial-gradient(circle at 90% 80%, rgba(0, 102, 255, 0.1) 0%, rgba(0, 0, 0, 0) 40%)"
            }}
          >
            {/* Background Decoration */}
            <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ zIndex: 0 }}>
              <div
                className="position-absolute bg-primary opacity-10 rounded-circle"
                style={{ width: "500px", height: "500px", top: "-250px", right: "-100px", filter: "blur(120px)" }}
              ></div>
              <div
                className="position-absolute bg-primary opacity-5 rounded-circle"
                style={{ width: "400px", height: "400px", bottom: "-100px", left: "-100px", filter: "blur(100px)" }}
              ></div>
            </div>

            <div className="home-hero-container container-fluid position-relative zindex-2">
              <div className="row align-items-center g-xl-5">
                <div className="col-xl-5 col-lg-5 text-center text-lg-start mb-5 mb-lg-0">
                  <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2 mb-4 animate__animated animate__fadeInDown">
                    <a
                      href="#ema"
                      className="badge text-white px-3 py-2 rounded-pill text-decoration-none d-inline-flex align-items-center"
                      style={{
                        background: "rgba(139, 92, 246, 0.2)",
                        border: "1px solid rgba(167, 139, 250, 0.45)",
                        backdropFilter: "blur(10px)"
                      }}
                    >
                      <span
                        className="badge rounded-pill px-2 py-0-5 me-2 fw-bold"
                        style={{
                          fontSize: "0.7rem",
                          background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
                          color: "#fff"
                        }}
                      >
                        IA
                      </span>
                      <span>Conoce a Ema · Tu asistente inteligente</span>
                      <i className="bx bx-down-arrow-alt ms-1 fs-6"></i>
                    </a>
                    <div
                      className="badge rounded-pill d-none d-sm-inline-flex align-items-center px-3 py-2 text-white"
                      style={{
                        background: "rgba(34, 197, 94, 0.18)",
                        border: "1px solid rgba(74, 222, 128, 0.4)",
                        backdropFilter: "blur(10px)",
                        color: "#4ade80",
                        fontSize: "0.82rem",
                        fontWeight: 600
                      }}
                    >
                      <i className="bx bx-check-shield me-1" style={{ color: "#4ade80", fontSize: "1rem" }}></i>
                      <span>Facturación DGII</span>
                    </div>
                    <ShareButton floating={false} title="ProVenta" text="Sistema de Facturación, POS e Inventario en República Dominicana (Windows, Web y Android)" url="https://www.proventa.app/" />
                  </div>
                  <h1 className="display-3 fw-extra-bold pb-2 pb-sm-3 mb-4 animate__animated animate__fadeInUp" style={{ lineHeight: "1.12" }}>
                    Sistema de <span className="text-primary text-gradient-blue">facturación y punto de venta</span> para negocios en República Dominicana
                  </h1>
                  <p className="fs-xl text-light opacity-80 mb-4 animate__animated animate__fadeInUp animate__delay-1s" style={{ maxWidth: "560px" }}>
                    Controla tu facturación, inventario, POS y facturación electrónica DGII desde un solo lugar. Disponible en Windows, Android y web, con Ema como tu asistente inteligente.
                  </p>

                  {/* CTAs con jerarquía premium */}
                  <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-center justify-content-lg-start gap-3 animate__animated animate__fadeInUp animate__delay-1s">
                    <a
                      id="my_download"
                      href={appUrl}
                      download
                      style={{ display: "none" }}
                    >
                      x
                    </a>
                    <a
                      href="https://app.proventa.do/#/register"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-lg btn-primary shadow-primary px-4 py-3 d-inline-flex align-items-center justify-content-center fw-bold"
                      style={{ borderRadius: "12px", minWidth: "220px", background: "linear-gradient(135deg, #0d6efd 0%, #4338ca 100%)", border: "none" }}
                    >
                      <i className="bx bx-globe fs-4 me-2"></i>
                      <span>Registra tu empresa ahora</span>
                      <i className="bx bx-chevron-right fs-4 ms-1 opacity-75"></i>
                    </a>
                    <a
                      href={"/"}
                      onClick={async (e) => download(e)}
                      className="btn btn-lg btn-outline-light border-opacity-25 px-4 py-3 d-inline-flex align-items-center justify-content-center"
                      style={{ borderRadius: "12px", minWidth: "190px", backdropFilter: "blur(10px)" }}
                    >
                      <i className="bx bxl-windows fs-4 me-2 text-info"></i>
                      Descargar Windows
                    </a>
                    <Link
                      to="/android"
                      className="btn btn-lg btn-outline-light border-opacity-25 px-3 py-3 d-inline-flex align-items-center justify-content-center"
                      style={{ borderRadius: "12px", minWidth: "160px", backdropFilter: "blur(10px)" }}
                    >
                      <i className="bx bxl-android fs-4 me-2 text-success"></i>
                      Android
                    </Link>
                  </div>

                  {/* Barra de confianza y compatibilidad */}
                  <div className="mt-4 pt-2 d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 opacity-80">
                    <div className="d-flex align-items-center fs-sm text-light">
                      <i className="bx bx-laptop text-primary me-2 fs-5"></i>
                      <span>Sin instalación obligatoria</span>
                    </div>
                    <div className="d-flex align-items-center fs-sm text-light">
                      <i className="bx bx-cloud-check text-info me-2 fs-5"></i>
                      <span>Sincronizado en la nube</span>
                    </div>
                    <div className="d-flex align-items-center fs-sm text-light">
                      <i className="bx bx-check-circle text-success me-2 fs-5"></i>
                      <span>15 días de prueba gratis</span>
                    </div>
                    <div className="d-flex align-items-center fs-sm text-light">
                      <i className="bi bi-stars me-2 fs-5" style={{ color: "#a78bfa" }}></i>
                      <span>Incluye Ema IA (15 consultas gratis)</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Link
                      to="/registro/"
                      className="d-inline-flex align-items-center gap-2 text-light opacity-60 small"
                      style={{ textDecoration: "none" }}
                    >
                      <i className="bx bx-info-circle fs-6" />
                      Guía para empezar
                      <i className="bx bx-right-arrow-alt" />
                    </Link>
                  </div>
                </div>

                <div className="col-xl-7 col-lg-7 d-flex justify-content-center animate__animated animate__fadeInRight">
                  <div className="home-hero-product position-relative">
                    <div className="position-absolute top-50 start-50 translate-middle bg-primary opacity-15 rounded-circle"
                      style={{
                        width: "120%",
                        height: "120%",
                        filter: "blur(130px)",
                        zIndex: -1
                      }}></div>

                    <div className="home-hero-screen">
                      <div className="home-hero-screenbar">
                        <span></span><span></span><span></span>
                        <small>{heroImageLabels[currentHeroImage]}</small>
                        <i className="bx bx-expand-alt"></i>
                      </div>
                      <img
                        src={heroImages[currentHeroImage]}
                        className="home-hero-image animate__animated animate__fadeIn"
                        key={currentHeroImage}
                        alt={`${heroImageLabels[currentHeroImage]} en ProVenta`}
                      />
                    </div>
                    <div className="home-hero-slider" aria-label="Capturas de ProVenta">
                      {heroImages.map((image, index) => (
                        <button
                          type="button"
                          key={image}
                          className={index === currentHeroImage ? "active" : ""}
                          onClick={() => setCurrentHeroImage(index)}
                          aria-label={`Mostrar ${heroImageLabels[index]}`}
                          aria-current={index === currentHeroImage ? "true" : undefined}
                        ></button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <AndroidBanner />

          {/* Seis necesidades clave */}
          <section className="container py-5 my-lg-4" aria-labelledby="core-needs-title">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: "760px" }}>
              <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-3 fw-semibold">
                FACTURACIÓN, POS E INVENTARIO
              </span>
              <h2 id="core-needs-title" className="h1 mb-3">
                Todo lo esencial para administrar y hacer crecer tu negocio
              </h2>
              <p className="fs-lg text-muted mb-0">
                Desde el cobro rápido en caja hasta el control de existencias, comprobantes fiscales DGII y análisis inteligente con Ema.
              </p>
            </div>
            <div className="row g-4">
              {coreNeeds.map((need) => (
                <div className="col-md-6 col-lg-4" key={need.title}>
                  <article className="h-100 p-4 rounded-4 border bg-white shadow-sm d-flex flex-column">
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                      style={{ width: 52, height: 52, background: `${need.color}1f` }}
                    >
                      <i className={`${need.icon} fs-3`} style={{ color: need.color }} aria-hidden="true"></i>
                    </div>
                    <h3 className="h5 mb-2">{need.title}</h3>
                    <p className="text-muted mb-4 flex-grow-1">{need.description}</p>
                    {need.to.startsWith("#") ? (
                      <a href={need.to} className="fw-semibold text-decoration-none d-inline-flex align-items-center">
                        {need.linkLabel} <i className="bx bx-right-arrow-alt ms-1 fs-5" aria-hidden="true"></i>
                      </a>
                    ) : (
                      <Link to={need.to} className="fw-semibold text-decoration-none d-inline-flex align-items-center">
                        {need.linkLabel} <i className="bx bx-right-arrow-alt ms-1 fs-5" aria-hidden="true"></i>
                      </Link>
                    )}
                  </article>
                </div>
              ))}
            </div>
          </section>

          <EmaSection headingAs="h2" showPageLink={true} />

          <hr />
          <section className="container py-5 my-lg-4 my-xl-5">
            <h2
              className="h1 text-center mx-auto mt-n2 mt-sm-0 pt-md-2"
              style={{ maxWidth: "930px" }}
            >
              La forma más rápida y eficiente de facturar, controlar inventario
              y vender en línea
            </h2>

            <div>
              <p className="pb-2 mb-4 mb-lg-5 text-center">
                Con ProVenta puedes gestionar todas las ventas de tu negocio
                desde un solo lugar. Nuestro software de facturación y punto de
                venta en la nube está diseñado para negocios en República
                Dominicana que buscan rapidez, control de inventario,
                integración con tienda en línea y una interfaz intuitiva para
                cajeros. Ideal para supermercados, colmados, ferreterías,
                farmacias, salones, librerías y mucho más.
              </p>
            </div>

            <div className="position-relative px-4 px-sm-5 mb-3 mb-md-4">
              <img
                src="/assets/img/pantalla_facturacion_claro.png"
                width="1079"
                className="d-block mx-auto"
                style={{
                  borderRadius: "1.5rem",
                  boxShadow: "0 1.875rem 7.5rem -.625rem rgba(124,125,152, .2)",
                }}
                alt="Consulta cliente en la DGII con su RNC desde el software de facturación ProVenta"
                loading="lazy"
              />
              <div
                className="position-absolute w-100"
                style={{ left: "0", bottom: "13%", paddingRight: "74.33%" }}
              >
                <img
                  src="/assets/img/factura-vista-previa.png"
                  width="308"
                  className="rellax d-block"
                  style={{
                    borderRadius: ".75rem",
                    boxShadow:
                      "0 1.875rem 7.5rem -.625rem rgba(124,125,152, .2)",
                  }}
                  alt="Vista previa de factura en PDF lista para enviar por email y WhatsApp"
                  data-rellax-percentage="0.5"
                  data-rellax-speed="1"
                  data-disable-parallax-down="lg"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* Featured functionality shortcuts */}
          <section
            className="position-relative overflow-hidden py-5"
            aria-labelledby="featured-functions-title"
            style={{
              background: "linear-gradient(180deg, #0b0f19 0%, #111827 52%, #0b0f19 100%)",
              borderTop: "1px solid rgba(255,255,255,.06)",
              borderBottom: "1px solid rgba(255,255,255,.06)",
            }}
          >
            <div
              className="position-absolute rounded-circle"
              style={{ width: 420, height: 420, top: -220, left: -130, background: "rgba(37,99,235,.16)", filter: "blur(90px)" }}
            ></div>
            <div
              className="position-absolute rounded-circle"
              style={{ width: 380, height: 380, right: -140, bottom: -210, background: "rgba(16,185,129,.13)", filter: "blur(90px)" }}
            ></div>

            <div className="container position-relative py-lg-4" style={{ zIndex: 2 }}>
              <div className="row align-items-end mb-5 gy-3">
                <div className="col-lg-8">
                  <span
                    className="badge rounded-pill px-3 py-2 mb-3"
                    style={{ color: "#93c5fd", background: "rgba(59,130,246,.12)", border: "1px solid rgba(96,165,250,.22)" }}
                  >
                    MUCHO MÁS QUE FACTURACIÓN
                  </span>
                  <h2 id="featured-functions-title" className="display-5 fw-bold text-white mb-3">
                    Cinco formas de llevar tu negocio al siguiente nivel
                  </h2>
                  <p className="fs-lg text-light opacity-60 mb-0" style={{ maxWidth: 720 }}>
                    Descubre las herramientas que hacen de ProVenta un sistema completo: conecta vendedores,
                    pedidos, compras, inventario, facturación y operaciones especializadas.
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <span className="text-light opacity-50 small">
                    Selecciona una función para conocerla <i className="bx bx-right-arrow-alt ms-1"></i>
                  </span>
                </div>
              </div>

              <div className="row g-4">
                <div className="col-md-6">
                  <article className="proventa-feature-card proventa-auto-card h-100 rounded-4 overflow-hidden position-relative" role="link" tabIndex="0" aria-label="Conocer ProVenta Auto" onClick={(event) => { if (!event.target.closest("a")) navigate("/proventa-auto/"); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate("/proventa-auto/"); } }}>
                    <div className="proventa-feature-glow"></div>
                    <div className="position-relative h-100 p-4 p-xl-5 d-flex flex-column" style={{ zIndex: 2 }}>
                      <div className="d-flex justify-content-between align-items-start mb-5">
                        <div className="proventa-feature-icon"><i className="bx bx-car"></i></div>
                        <span className="proventa-card-number">01</span>
                      </div>
                      <div className="mt-auto">
                        <small className="d-block text-uppercase fw-bold mb-2" style={{ color: "#fcd34d", letterSpacing: ".12em" }}>Gestión especializada para talleres</small>
                        <h3 className="display-6 text-white fw-bold mb-3">ProVenta Auto</h3>
                        <p className="text-light opacity-70 mb-4" style={{ maxWidth: 520 }}>
                          Una nueva experiencia creada para talleres y negocios automotrices. Mantén tus servicios,
                          vehículos, clientes y operación conectados en un solo lugar.
                        </p>
                        <Link to="/proventa-auto/" className="proventa-feature-link">
                          Conocer ProVenta Auto <i className="bx bx-right-arrow-alt"></i>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>

                <div className="col-md-6">
                  <article className="proventa-feature-card reparaciones-card h-100 rounded-4 overflow-hidden position-relative" role="link" tabIndex="0" aria-label="Conocer ProVenta Reparaciones" onClick={(event) => { if (!event.target.closest("a")) navigate("/proventa-reparaciones/"); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate("/proventa-reparaciones/"); } }}>
                    <div className="proventa-feature-glow"></div>
                    <div className="position-relative h-100 p-4 p-xl-5 d-flex flex-column" style={{ zIndex: 2 }}>
                      <div className="d-flex justify-content-between align-items-start mb-5">
                        <div className="proventa-feature-icon"><i className="bx bx-wrench"></i></div>
                        <span className="proventa-card-number">02</span>
                      </div>
                      <div className="mt-auto">
                        <small className="d-block text-uppercase fw-bold mb-2" style={{ color: "#2dd4bf", letterSpacing: ".12em" }}>Servicio técnico y talleres</small>
                        <h3 className="display-6 text-white fw-bold mb-3">ProVenta Reparaciones</h3>
                        <p className="text-light opacity-70 mb-4" style={{ maxWidth: 520 }}>
                          Controla cada equipo desde la recepción hasta la factura. Modo rápido y avanzado, presupuestos, repuestos, asignación de técnicos y facturación e-CF.
                        </p>
                        <Link to="/proventa-reparaciones/" className="proventa-feature-link">
                          Conocer ProVenta Reparaciones <i className="bx bx-right-arrow-alt"></i>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>

                <div className="col-md-6">
                  <article className="proventa-feature-card kiosko-card h-100 rounded-4 overflow-hidden position-relative" role="link" tabIndex="0" aria-label="Conocer ProVenta Kiosko" onClick={(event) => { if (!event.target.closest("a")) navigate("/proventa-kiosko/"); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate("/proventa-kiosko/"); } }}>
                    <div className="proventa-feature-glow"></div>
                    <div className="position-relative h-100 p-4 p-xl-5 d-flex flex-column" style={{ zIndex: 2 }}>
                      <div className="d-flex justify-content-between align-items-start mb-4">
                        <div className="proventa-feature-icon"><i className="bx bxl-android"></i></div>
                        <span className="proventa-card-number">03</span>
                      </div>
                      <div className="mt-auto">
                        <small className="d-block text-uppercase fw-bold mb-2" style={{ color: "#c4b5fd", letterSpacing: ".12em" }}>La evolución táctil para tablets</small>
                        <h3 className="h1 text-white fw-bold mb-3">ProVenta Kiosko</h3>
                        <p className="text-light opacity-70 mb-4">
                          Convierte una tablet Android en un punto de venta conectado a ProVenta. Toma pedidos, gestiona órdenes abiertas por mesa o barra y factura rápido sin llenar tu negocio de computadoras.
                        </p>
                        <Link to="/proventa-kiosko/" className="proventa-feature-link">
                          Conocer ProVenta Kiosko <i className="bx bx-right-arrow-alt"></i>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>

                <div className="col-md-6">
                  <article className="proventa-feature-card pos-card h-100 rounded-4 overflow-hidden position-relative" role="link" tabIndex="0" aria-label="Conocer el Punto de Venta POS" onClick={(event) => { if (!event.target.closest("a")) navigate("/pos/"); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate("/pos/"); } }}>
                    <div className="proventa-feature-glow"></div>
                    <div className="position-relative h-100 p-4 p-xl-5 d-flex flex-column" style={{ zIndex: 2 }}>
                      <div className="d-flex justify-content-between align-items-start mb-4">
                        <div className="proventa-feature-icon"><i className="bx bx-store-alt"></i></div>
                        <span className="proventa-card-number">04</span>
                      </div>
                      <div className="mt-auto">
                        <small className="d-block text-uppercase fw-bold mb-2" style={{ color: "#7dd3fc", letterSpacing: ".12em" }}>Vende sin detenerte</small>
                        <h3 className="h1 text-white fw-bold mb-3">Punto de Venta POS</h3>
                        <p className="text-light opacity-70 mb-4">
                          Facturación ágil, códigos de barras, inventario en tiempo real y una operación pensada para
                          atender más clientes con velocidad y precisión.
                        </p>
                        <Link to="/pos/" className="proventa-feature-link">
                          Conocer el POS <i className="bx bx-right-arrow-alt"></i>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>

                <div className="col-12">
                  <article className="proventa-feature-card sales-force-card h-100 rounded-4 overflow-hidden position-relative" role="link" tabIndex="0" aria-label="Conocer Fuerza de Ventas con ProVenta" onClick={(event) => { if (!event.target.closest("a")) navigate("/fuerza-de-venta/"); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate("/fuerza-de-venta/"); } }}>
                    <div className="proventa-feature-glow"></div>
                    <div className="row g-0 align-items-center position-relative h-100" style={{ zIndex: 2 }}>
                      <div className="col-lg-6 p-4 p-xl-5">
                        <div className="d-flex justify-content-between align-items-start mb-5">
                          <div className="proventa-feature-icon"><i className="bx bx-group"></i></div>
                          <span className="proventa-card-number">05</span>
                        </div>
                        <small className="d-block text-uppercase fw-bold mb-2" style={{ color: "#93c5fd", letterSpacing: ".12em" }}>Tu equipo vende. ProVenta conecta todo lo demás.</small>
                        <h3 className="display-6 text-white fw-bold mb-3">Fuerza de Ventas</h3>
                        <p className="text-light opacity-70 mb-4" style={{ maxWidth: 560 }}>
                          Tus vendedores toman pedidos desde el celular; la oficina los recibe para procesar y facturar.
                          Controla comisiones, metas y resultados sin volver a digitar la venta.
                        </p>
                        <Link to="/fuerza-de-venta/" className="proventa-feature-link">
                          Conocer Fuerza de Ventas <i className="bx bx-right-arrow-alt"></i>
                        </Link>
                      </div>
                      <div className="col-lg-6 align-self-stretch d-flex align-items-end justify-content-end">
                        <div className="sales-force-preview">
                          <div className="sales-force-preview-bar"><i></i><i></i><i></i><span>Dashboard de Fuerza de Ventas</span></div>
                          <img src="/assets/img/fuerza-venta/dashboard-fuerza-venta.png" alt="Dashboard de Fuerza de Ventas de ProVenta con metas, comisiones y pedidos" loading="lazy" />
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            <style>{`
              .proventa-feature-card {
                min-height: 390px;
                background: rgba(255,255,255,.035);
                border: 1px solid rgba(255,255,255,.09);
                box-shadow: 0 24px 70px rgba(0,0,0,.22);
                transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease;
                cursor: pointer;
              }
              .proventa-feature-card:focus-visible { outline: 3px solid #fbbf24; outline-offset: 4px; }
              .proventa-feature-card:hover {
                transform: translateY(-8px);
                border-color: rgba(255,255,255,.2);
                box-shadow: 0 32px 90px rgba(0,0,0,.36);
              }
              .proventa-feature-glow {
                position: absolute;
                width: 270px;
                height: 270px;
                top: -145px;
                right: -105px;
                border-radius: 50%;
                filter: blur(45px);
                opacity: .48;
                transition: opacity .3s ease, transform .3s ease;
              }
              .proventa-feature-card:hover .proventa-feature-glow { opacity: .75; transform: scale(1.15); }
              .proventa-auto-card { background: linear-gradient(145deg,rgba(120,53,15,.32),rgba(255,255,255,.025) 60%); }
              .proventa-auto-card .proventa-feature-glow { background: #f59e0b; }
              .purchase-card { background: linear-gradient(145deg,rgba(6,78,59,.38),rgba(255,255,255,.025) 60%); }
              .purchase-card .proventa-feature-glow { background: #10b981; }
              .reparaciones-card { background: linear-gradient(145deg,rgba(13,148,136,.36),rgba(255,255,255,.025) 60%); }
              .reparaciones-card .proventa-feature-glow { background: #14b8a6; }
              .shortcuts-card { background: linear-gradient(145deg,rgba(76,29,149,.31),rgba(255,255,255,.025) 60%); }
              .shortcuts-card .proventa-feature-glow { background: #8b5cf6; }
              .kiosko-card { background: linear-gradient(145deg,rgba(92,52,219,.36),rgba(255,255,255,.025) 60%); }
              .kiosko-card .proventa-feature-glow { background: #7c3aed; }
              .pos-card { background: linear-gradient(145deg,rgba(7,89,133,.34),rgba(255,255,255,.025) 60%); }
              .pos-card .proventa-feature-glow { background: #0ea5e9; }
              .sales-force-card { min-height: 430px; background: linear-gradient(125deg,rgba(30,64,175,.46),rgba(12,30,61,.72) 58%,rgba(255,255,255,.025)); }
              .sales-force-card .proventa-feature-glow { width: 420px; height: 420px; top: -180px; right: 24%; background: #2563eb; }
              .sales-force-preview { width: 96%; margin: 4rem -2.5rem -2.5rem 0; padding: 7px; border: 1px solid rgba(255,255,255,.15); border-radius: 18px 18px 0 0; background: rgba(255,255,255,.08); box-shadow: 0 28px 70px rgba(0,0,0,.38); transform: rotate(-1deg); transition: transform .35s ease; }
              .sales-force-card:hover .sales-force-preview { transform: translateY(-8px) rotate(0); }
              .sales-force-preview-bar { display: flex; align-items: center; gap: 6px; height: 29px; padding: 0 9px; border-radius: 10px 10px 0 0; background: #f8fafc; }
              .sales-force-preview-bar i { width: 7px; height: 7px; border-radius: 50%; background: #fb7185; }
              .sales-force-preview-bar i:nth-child(2) { background: #fbbf24; }
              .sales-force-preview-bar i:nth-child(3) { background: #34d399; }
              .sales-force-preview-bar span { margin: auto; color: #94a3b8; font-size: .62rem; font-weight: 700; }
              .sales-force-preview img { display: block; width: 100%; }
              .proventa-feature-icon {
                width: 64px;
                height: 64px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                border-radius: 18px;
                color: #fff;
                font-size: 2rem;
                background: rgba(255,255,255,.1);
                border: 1px solid rgba(255,255,255,.13);
                backdrop-filter: blur(10px);
              }
              .proventa-card-number { color: rgba(255,255,255,.15); font-size: 2.5rem; font-weight: 800; line-height: 1; }
              .proventa-feature-link {
                display: inline-flex;
                align-items: center;
                gap: .5rem;
                color: #fff;
                font-weight: 700;
                text-decoration: none;
              }
              .proventa-feature-link i { font-size: 1.45rem; transition: transform .25s ease; }
              .proventa-feature-link:hover { color: #fff; }
              .proventa-feature-link:hover i { transform: translateX(6px); }
              @media (max-width: 767.98px) {
                .proventa-feature-card { min-height: 350px; }
                .sales-force-card { min-height: auto; }
                .sales-force-preview { width: calc(100% - 1.5rem); margin: 0 0 -1rem 1.5rem; }
              }
            `}</style>
          </section>

          <LandingRedesign />
          <LandingConversion />

          <section className="bg-secondary pt-lg-4 pt-xl-5 overflow-hidden">
            <div className="container pt-5">
              <div className="row pt-2 pt-sm-3 pt-md-4">
                <div className="col-md-6 col-xl-5 col-xxl-4 text-center text-md-start pb-4 pb-sm-5 mb-2 mb-md-3 mb-lg-4 mb-xl-5">
                  <h2 className="h1 mb-5">
                    Pistolas de códigos de barras disponibles:
                  </h2>
                  <div className="d-flex d-md-block mt-n2 mt-sm-0">
                    <div className="row row-cols-1 row-cols-lg-2 align-items-lg-end me-1 me-md-0 pb-md-4 mb-md-3">
                      <div className="col">
                        <h3 className="fs-base fw-normal opacity-60 mb-2">
                          ProVenta.do
                        </h3>
                        <div className="text-nowrap text-warning pb-1 mb-2">
                          <i className="bx bxs-star"></i>
                          <i className="bx bxs-star"></i>
                          <i className="bx bxs-star"></i>
                          <i className="bx bxs-star"></i>
                          <i className="bx bxs-star"></i>
                        </div>
                        <h4 className="mb-1">Precio oferta</h4>
                        <p className="mb-0">Solo RD$ 1,499</p>
                      </div>
                      <div className="col d-xl-flex justify-content-end">
                        <a
                          className="btn btn-dark btn-lg w-xl-100 px-3 py-2 ms-xl-3 mt-3 mt-lg-0"
                          href="https://proventa.do/producto/pistola-codigo-barras-portatil-bidimensional-cable-usb/6262f2ec77802c03a4c25867"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <i className="bi bi-cart-check"></i>
                          &nbsp;&nbsp;Comprar ahora
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-xl-7 col-xxl-8">
                  <a
                    href="https://proventa.do/producto/pistola-codigo-barras-portatil-bidimensional-cable-usb/6262f2ec77802c03a4c25867"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src="/assets/img/market/pistola-codigos-barras.png"
                      width="618"
                      className="rellax d-block mx-auto mb-10"
                      alt="Pistola de códigos de barras portátil USB para punto de venta ProVenta"
                      loading="lazy"
                    />
                  </a>
                  <div
                    className="d-none d-xl-block"
                    style={{ marginBottom: "-450px" }}
                  ></div>
                  <div
                    className="d-none d-lg-block d-xl-none"
                    style={{ marginBottom: "-800px" }}
                  ></div>
                  <div
                    className="d-none d-sm-block d-lg-none"
                    style={{ marginBottom: "-400px" }}
                  ></div>
                  <div
                    className="d-sm-none"
                    style={{ marginBottom: "-240px" }}
                  ></div>
                </div>
              </div>
            </div>
          </section>

          <section className="container py-5" id="todos-nuestros-modulos" aria-labelledby="all-modules-title">
            <h2 className="h3 mb-4" id="all-modules-title">Todos nuestros módulos</h2>
            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/funcionalidades/inventario/">Inventario y Facturación <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">Existencias, kardex, costos, variantes, combos y rentabilidad.</p>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/pos/">Punto de Venta POS <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">Cobro rápido, promociones, impresión silenciosa, Azul y CardNet.</p>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/funcionalidades/facturacion-electronica/">Facturación Electrónica <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">Emisión y seguimiento de comprobantes e-CF integrados con la DGII.</p>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/funcionalidades/ordenes-de-compra/">Órdenes de Compra <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">Compras multimoneda, recepciones parciales y cuentas por pagar.</p>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/proventa-auto/">ProVenta Auto <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">Gestiona vehículos, órdenes de trabajo y servicios de tu taller.</p>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/proventa-reparaciones/">ProVenta Reparaciones <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">Registra equipos y da seguimiento a cada reparación.</p>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/fuerza-de-venta/">Fuerza de Ventas <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">Conecta los pedidos de tus vendedores con la facturación.</p>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="h5 mb-2">
                  <Link to="/proventa-kiosko/">ProVenta Kiosko <i className="bx bx-right-arrow-alt" aria-hidden="true"></i></Link>
                </h3>
                <p className="text-muted mb-0">POS táctil para tablets Android, órdenes abiertas y facturación rápida.</p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
      <WhatsAppButton />
    </HelmetProvider>
  );
}

export default Index;
