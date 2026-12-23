import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Link } from "react-router-dom";
import WhatsAppButton from "../components/buttons/whats-app-button";
import ShareButton from "../components/buttons/share-button";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Android = () => {
  const helmetContext = {};
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ProVenta para Android",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android",
    url: "https://www.proventa.app/android/",
    downloadUrl: "https://play.google.com/store/apps/details?id=com.proventa.app",
    description: "Factura desde tu celular Android, crea cotizaciones y registra pedidos. Mantén tus ventas sincronizadas con ProVenta estés donde estés.",
    offers: {
      "@type": "Offer",
      price: "600",
      priceCurrency: "DOP",
    },
  };

  return (
    <HelmetProvider context={helmetContext}>
      <Helmet>
        <title>App de Facturación para Android en RD | ProVenta</title>
        <meta
          name="description"
          content="Factura desde tu celular Android, crea cotizaciones y registra pedidos. Mantén tus ventas sincronizadas con ProVenta estés donde estés."
        />
        <meta
          name="keywords"
          content="app de facturación android, facturar desde el celular RD, aplicación de facturación, cotizaciones y pedidos móvil, impresora térmica Bluetooth, POS Android, ProVenta"
        />
        <link rel="canonical" href="https://www.proventa.app/android/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="App de Facturación para Android en RD | ProVenta" />
        <meta property="og:description" content="Factura desde tu celular Android, crea cotizaciones y registra pedidos. Mantén tus ventas sincronizadas con ProVenta estés donde estés." />
        <meta property="og:url" content="https://www.proventa.app/android/" />
        <meta property="og:image" content="https://www.proventa.app/assets/img/android/dashboard_android_kpis.jpeg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div className="bg-dark text-light min-vh-100 d-flex flex-column">
        <Header />

        {/* Hero Section */}
        <section
          className="position-relative pt-5 pb-4 pb-lg-5 overflow-hidden"
          style={{ marginTop: "80px" }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
                <span className="badge rounded-pill px-3 py-2 mb-3 text-info bg-info bg-opacity-10 border border-info border-opacity-25">
                  <i className="bx bxl-android me-1"></i> APP INDIVIDUAL PARA VENDER EN CAMPO
                </span>
                <h1 className="display-4 fw-bold text-white mb-3">
                  Aplicación de facturación para Android
                </h1>
                <p className="lead text-light opacity-75 mb-4">
                  Pensada para vendedores y dueños de negocio que necesitan facturar fuera del establecimiento. Crea facturas, cotizaciones y pedidos desde tu celular, imprime vía Bluetooth y mantén tus ventas sincronizadas con ProVenta.
                </p>
                <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.proventa.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg rounded-pill"
                  >
                    <i className="bx bxl-play-store fs-4 me-2"></i>
                    Descargar en Google Play
                  </a>
                  <Link
                    to="/"
                    className="btn btn-outline-light btn-lg rounded-pill"
                  >
                    Ver versión Windows y web
                  </Link>
                </div>
                <div
                  className="mt-4 p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10 shadow-sm mx-auto mx-lg-0"
                  style={{ maxWidth: "460px" }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <i className="bx bx-gift me-2 text-primary fs-4"></i>
                    <span className="text-white fw-medium">
                      Beneficio exclusivo:
                    </span>
                  </div>
                  <ul className="list-unstyled mb-0 text-light opacity-75 small">
                    <li className="mb-2 d-flex align-items-start">
                      <i className="bx bx-check-circle me-2 text-primary mt-1"></i>
                      <span>
                        <strong>Gratis:</strong> Incluida en todos los planes ProVenta Desktop y web.
                      </span>
                    </li>
                    <li className="mb-2 d-flex align-items-start">
                      <i className="bx bx-check-circle me-2 text-primary mt-1"></i>
                      <span>
                        <strong>Prueba sin riesgo:</strong> 7 días gratis para nuevos usuarios.
                      </span>
                    </li>
                    <li className="d-flex align-items-start">
                      <i className="bx bx-check-circle me-2 text-primary mt-1"></i>
                      <span>
                        <strong>Independiente:</strong> RD$600 mensual (solo versión móvil).
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 position-relative">
                <div
                  className="position-absolute top-50 start-50 translate-middle rounded-circle bg-primary opacity-25 blur-3xl"
                  style={{
                    width: "300px",
                    height: "300px",
                    filter: "blur(60px)",
                    zIndex: 0,
                  }}
                ></div>

                <div className="text-center position-relative zindex-2">
                  <img
                    src="/assets/img/android/dashboard_android_kpis.jpeg"
                    alt="Dashboard de ventas y control en ProVenta Android"
                    className="img-fluid rounded-3 shadow-lg border border-secondary"
                    style={{
                      maxHeight: "600px",
                      transform: "rotate(-5deg)",
                      backfaceVisibility: "hidden",
                      willChange: "transform",
                    }}
                  />
                  <img
                    src="/assets/img/android/pantalla_generar_nueva_factura_android.jpeg"
                    alt="Crear factura y pedido desde el celular con ProVenta Android"
                    className="img-fluid rounded-3 shadow-lg border border-secondary position-absolute top-50 start-0 translate-middle-y d-none d-md-block"
                    style={{
                      maxHeight: "450px",
                      transform: "rotate(5deg) translateX(-20%)",
                      zIndex: -1,
                      backfaceVisibility: "hidden",
                      willChange: "transform",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-5">
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="card bg-white border-0 h-100 text-center p-4 rounded-4 shadow-sm hover-lift-light">
                <div className="card-body">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="bx bx-file fs-2"></i>
                  </div>
                  <h2 className="h5 text-dark">Facturas, cotizaciones y NCF</h2>
                  <p className="text-muted small mb-0">
                    Emite facturas válidas para crédito fiscal y consumo, crea cotizaciones y registra pedidos directamente frente al cliente.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card bg-white border-0 h-100 text-center p-4 rounded-4 shadow-sm hover-lift-light">
                <div className="card-body">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="bx bx-printer fs-2"></i>
                  </div>
                  <h2 className="h5 text-dark">Impresión térmica Bluetooth</h2>
                  <p className="text-muted small mb-0">
                    Conecta tu impresora portátil y entrega tickets al instante durante entregas a domicilio o ventas en ruta.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card bg-white border-0 h-100 text-center p-4 rounded-4 shadow-sm hover-lift-light">
                <div className="card-body">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="bx bx-box fs-2"></i>
                  </div>
                  <h2 className="h5 text-dark">Existencias y precios al día</h2>
                  <p className="text-muted small mb-0">
                    Consulta inventario, precios y fotos de productos desde tu celular antes de cerrar cada venta fuera del local.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card bg-white border-0 h-100 text-center p-4 rounded-4 shadow-sm hover-lift-light">
                <div className="card-body">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="bx bx-cloud fs-2"></i>
                  </div>
                  <h2 className="h5 text-dark">Sincronización en la nube</h2>
                  <p className="text-muted small mb-0">
                    Usa la app de forma independiente o sincronizada con tu sistema ProVenta en Windows y web. Comparte recibos en PDF por WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cross-link to Fuerza de Ventas for clear differentiation */}
        <section className="container py-4">
          <div
            className="rounded-4 p-4 p-lg-5"
            style={{
              background: "rgba(59, 130, 246, 0.08)",
              border: "1px solid rgba(96, 165, 250, 0.25)",
            }}
          >
            <div className="row align-items-center gy-4">
              <div className="col-lg-8">
                <span className="badge rounded-pill px-3 py-2 mb-3 bg-primary bg-opacity-25 text-info">
                  ¿TRABAJAS CON UN EQUIPO COMERCIAL?
                </span>
                <h2 className="h3 text-white mb-2">
                  ¿Necesitas gestionar varios vendedores y supervisar sus metas?
                </h2>
                <p className="text-light opacity-75 mb-0">
                  La app de Android está orientada al trabajo individual: facturar desde el celular, crear cotizaciones y registrar pedidos. Si tu empresa maneja un equipo en la calle y necesitas supervisar ventas realizadas, comisiones y rendimiento comercial, revisa nuestro módulo de Fuerza de Ventas.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <Link
                  to="/fuerza-de-venta/"
                  className="btn btn-outline-light rounded-pill px-4 py-2 fw-semibold"
                >
                  Ver Fuerza de Ventas <i className="bx bx-right-arrow-alt ms-1 align-middle"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="container py-5 mb-5">
          <h2 className="text-center text-white mb-5">Todo lo que necesitas en tu celular</h2>
          <div className="row g-4 justify-content-center">
            <div className="col-6 col-md-3">
              <img
                src="/assets/img/android/listado_productos_con_imagenes.jpeg"
                className="img-fluid rounded-3 shadow border border-secondary"
                alt="Catálogo visual de productos en ProVenta Android"
                loading="lazy"
              />
              <p className="text-center mt-2 text-light opacity-75 small">
                Catálogo Visual
              </p>
            </div>
            <div className="col-6 col-md-3">
              <img
                src="/assets/img/android/factura_detalle_android.jpeg"
                className="img-fluid rounded-3 shadow border border-secondary"
                alt="Detalle de factura generada en ProVenta Android"
                loading="lazy"
              />
              <p className="text-center mt-2 text-light opacity-75 small">
                Detalle de Ventas
              </p>
            </div>
            <div className="col-6 col-md-3">
              <img
                src="/assets/img/android/opciones_imprimir_android_pdf_impresora_compartir.jpeg"
                className="img-fluid rounded-3 shadow border border-secondary"
                alt="Opciones para imprimir, exportar PDF y compartir por WhatsApp en Android"
                loading="lazy"
              />
              <p className="text-center mt-2 text-light opacity-75 small">
                Comparte y Exporta
              </p>
            </div>
            <div className="col-6 col-md-3">
              <img
                src="/assets/img/android/listado_facturas_android.jpeg"
                className="img-fluid rounded-3 shadow border border-secondary"
                alt="Historial completo de facturas en ProVenta Android"
                loading="lazy"
              />
              <p className="text-center mt-2 text-light opacity-75 small">
                Historial Completo
              </p>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="bg-primary py-5 mt-auto">
          <div className="container text-center">
            <h2 className="text-white mb-3">
              Descarga ProVenta para Android por RD$600 mensuales.
            </h2>
            <p className="lead text-white opacity-90 mb-4">
              Sin contratos largos, sin complicaciones.{" "}
              <br className="d-none d-md-inline" />
              Incluida gratis si ya usas ProVenta Desktop o web.
            </p>
            <a
              href="https://play.google.com/store/apps/details?id=com.proventa.app"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light btn-lg rounded-pill shadow px-4 py-2"
            >
              <i className="bx bxl-play-store fs-4 me-2"></i>
              Descargar en Google Play
            </a>
            <p className="text-white mt-3 opacity-75 mb-0 small">
              Versión Android • Prueba gratis por 7 días
            </p>
          </div>
        </section>

        <Footer />
      </div>
      <WhatsAppButton />
      <ShareButton />
    </HelmetProvider>
  );
};

export default Android;
