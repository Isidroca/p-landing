import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/buttons/whats-app-button";
import ShareButton from "../components/buttons/share-button";

const features = [
  ["bx-sync", "#34d399", "Inventario actualizado con cada venta", "Cada factura o ticket emitido descuenta automáticamente las unidades vendidas, manteniendo tus existencias al día sin conteos manuales."],
  ["bx-bell", "#f59e0b", "Alertas de existencias mínimas", "Configura niveles mínimos por producto y recibe alertas oportunas antes de quedarte sin mercancía de alta rotación."],
  ["bx-history", "#38bdf8", "Historial de movimientos y kardex", "Consulta entradas, salidas, ajustes, traslados y ventas en un kardex detallado para auditar cada cambio en tu stock."],
  ["bx-customize", "#818cf8", "Productos con variantes", "Administra tallas, colores, presentaciones o sabores bajo un mismo catálogo con control individual de existencias y precios."],
  ["bx-layer", "#f472b6", "Productos compuestos y combos", "Arma kits, combos o recetas que descuentan automáticamente cada componente del inventario al momento de facturar."],
  ["bx-dollar-circle", "#22c55e", "Control de costos", "Registra el costo de compra de cada artículo y mantenlo actualizado con cada recepción para conocer tu inversión real."],
  ["bx-trending-up", "#2dd4bf", "Márgenes de ganancia", "Calcula automáticamente el margen y porcentaje de utilidad por producto para fijar precios rentables y competitivos."],
  ["bx-barcode-reader", "#a78bfa", "Códigos de barras", "Escanea e imprime etiquetas con códigos de barras para agilizar la facturación en caja, la recepción y el conteo físico."],
  ["bx-cart-add", "#60a5fa", "Órdenes de compra", "Genera órdenes a proveedores cuando falte mercancía y actualiza existencias y costos al recibirla."],
  ["bx-bar-chart-alt-2", "#fb7185", "Reportes de rentabilidad", "Analiza qué productos generan mayor utilidad, cuáles rotan más rápido y dónde está concentrado tu capital."],
];

const steps = [
  ["01", "bx-barcode-reader", "Registra tu catálogo", "Crea productos simples, con variantes o combos, asigna códigos de barras, costos y precios."],
  ["02", "bx-cart-add", "Abastece con órdenes de compra", "Solicita mercancía a tus proveedores y recibe entregas completas o parciales directo al inventario."],
  ["03", "bx-receipt", "Factura y descuenta al instante", "Cada venta actualiza tus existencias en tiempo real y registra el movimiento en el kardex."],
  ["04", "bx-bar-chart-alt-2", "Mide costos y rentabilidad", "Revisa alertas de stock mínimo, márgenes de ganancia y reportes de utilidad para decidir mejor."],
];

const faqs = [
  ["¿El inventario se actualiza automáticamente al facturar?", "Sí. Cada vez que emites una factura o venta en el punto de venta, ProVenta descuenta las unidades vendidas al instante y registra la salida en el historial."],
  ["¿Puedo manejar productos con tallas, colores o presentaciones?", "Sí. Puedes crear productos con variantes para controlar el stock, código de barras y precio de cada presentación de forma ordenada."],
  ["¿Cómo funcionan los productos compuestos y combos?", "Puedes agrupar varios artículos en un combo o producto compuesto. Al venderlo, el sistema descuenta automáticamente las cantidades correspondientes de cada componente."],
  ["¿ProVenta incluye kardex e historial de movimientos?", "Sí. Cada entrada por compra, salida por venta, ajuste o devolución queda registrada con fecha, usuario, cantidad y balance resultante."],
  ["¿Puedo recibir alertas cuando un producto esté por agotarse?", "Sí. Defines una existencia mínima por artículo y ProVenta te muestra qué productos necesitan reposición antes de que pierdas ventas."],
  ["¿Cómo se conectan las órdenes de compra con el inventario?", "Cuando recibes una orden de compra, las cantidades ingresan al inventario y los costos de los productos se actualizan automáticamente."],
];

const Inventario = () => (
  <React.Fragment>
    <Helmet>
      <title>Sistema de Facturación e Inventario en RD | ProVenta</title>
      <meta name="description" content="Controla existencias, costos, precios y movimientos de productos. Factura y actualiza tu inventario automáticamente con ProVenta." />
      <meta name="keywords" content="sistema de facturacion e inventario, programa de facturacion e inventario, control de inventario RD, kardex, facturación e inventario República Dominicana" />
      <link rel="canonical" href="https://www.proventa.app/funcionalidades/inventario/" />
      <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Sistema de Facturación e Inventario ProVenta", applicationCategory: "BusinessApplication", operatingSystem: "Windows", description: "Controla existencias, costos, precios y movimientos de productos. Factura y actualiza tu inventario automáticamente con ProVenta." })}</script>
    </Helmet>
    <div className="bg-dark text-light min-vh-100 d-flex flex-column">
      <Header />
      <main>
        <section className="position-relative overflow-hidden py-5" style={{ marginTop: 80, background: "radial-gradient(ellipse at 18% 45%,rgba(16,185,129,.18),transparent 58%),radial-gradient(ellipse at 85% 10%,rgba(59,130,246,.16),transparent 55%),#0b0f19" }}>
          <div className="container py-lg-5"><div className="row align-items-center gy-5">
            <div className="col-lg-6 text-center text-lg-start">
              <span className="badge rounded-pill px-3 py-2 mb-4" style={{ color: "#6ee7b7", background: "rgba(16,185,129,.13)", border: "1px solid rgba(16,185,129,.28)" }}>FACTURACIÓN E INVENTARIO EN RD</span>
              <h1 className="display-4 fw-bold text-white mb-4">Sistema de facturación y control de inventario</h1>
              <p className="fs-lg text-light opacity-75 mb-4">Controla existencias, costos, precios y movimientos de productos desde un solo lugar. Cada factura emitida actualiza tu inventario automáticamente para evitar faltantes y proteger tu rentabilidad.</p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start mb-4"><Link to="/como-instalar-proventa/" className="btn btn-lg px-5 py-3 fw-bold rounded-pill text-dark" style={{ background: "linear-gradient(135deg,#34d399,#22d3ee)" }}><i className="bx bx-download me-2" />Descargar ProVenta</Link><a href="https://wa.me/18097874963" target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-outline-light border-opacity-25 px-4 py-3 rounded-pill"><i className="bx bxl-whatsapp me-2 text-success" />Solicitar información</a></div>
              <p className="small opacity-50"><i className="bx bx-check-circle text-success me-2" />Prueba gratis por 15 días · Sin tarjeta de crédito</p>
            </div>
            <div className="col-lg-6"><div className="rounded-4 p-4 mx-auto" style={{ maxWidth: 500, background: "rgba(255,255,255,.045)", border: "1px solid rgba(255,255,255,.1)", boxShadow: "0 30px 80px rgba(0,0,0,.3)" }}>
              <div className="d-flex justify-content-between mb-4"><div><strong className="text-white">Control de Stock en Tiempo Real</strong><br /><small className="opacity-50">Kardex y rentabilidad</small></div><span className="badge rounded-pill align-self-start px-3 py-2" style={{ color: "#6ee7b7", background: "rgba(16,185,129,.13)" }}>Sincronizado</span></div>
              <div className="rounded-3 p-3 mb-3" style={{ background: "rgba(0,0,0,.2)" }}>{[["Taladro Percutor 20V", "18 uds", "Margen 34%"], ["Juego de Brocas Pro", "4 uds · Mínimo", "Margen 42%"], ["Combo Pintura + Rodillo", "27 uds", "Margen 29%"]].map(r => <div className="row py-2 border-bottom border-light border-opacity-10 small align-items-center" key={r[0]}><div className="col-6">{r[0]}</div><div className="col-3 opacity-75">{r[1]}</div><div className="col-3 text-end text-success">{r[2]}</div></div>)}</div>
              <div className="d-flex justify-content-between"><small className="opacity-50">Última actualización<br /><span className="text-light">Al emitir Factura #F-04821</span></small><div className="text-end"><small className="opacity-50">Valor en inventario</small><h4 className="text-white mb-0">RD$ 482,900</h4></div></div>
            </div></div>
          </div></div>
        </section>

        <section className="py-4" style={{ background: "linear-gradient(90deg,rgba(16,185,129,.1),rgba(14,165,233,.1))", borderBlock: "1px solid rgba(255,255,255,.07)" }}>
          <div className="container">
            <div className="row g-3 text-center">
              {[["bx-sync", "Stock automático", "Descuento en cada venta"], ["bx-history", "Kardex completo", "Trazabilidad total"], ["bx-barcode-reader", "Códigos de barras", "Lectura e impresión"], ["bx-trending-up", "Rentabilidad", "Costos y márgenes reales"]].map(item => <div className="col-6 col-lg-3" key={item[1]}><div className="h-100 p-3"><i className={`bx ${item[0]} fs-2 text-success mb-2`} /><div className="text-white fw-bold">{item[1]}</div><small className="opacity-60">{item[2]}</small></div></div>)}
            </div>
          </div>
        </section>

        <section className="container py-5 my-lg-4">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-info rounded-pill px-3 py-2 mb-3">TODO EN UN SOLO SISTEMA</span>
            <h2 className="display-5 text-white">Funciones clave de inventario y facturación</h2>
            <p className="fs-lg opacity-60">Diseñado para negocios en República Dominicana que necesitan vender rápido y controlar cada unidad.</p>
          </div>
          <div className="row g-4">
            {features.map(f => (
              <div className="col-md-6 col-lg-4" key={f[2]}>
                <article className="h-100 p-4 rounded-4" style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.075)" }}>
                  <div className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3" style={{ width: 52, height: 52, background: `${f[1]}1f` }}>
                    <i className={`bx ${f[0]} fs-3`} style={{ color: f[1] }} />
                  </div>
                  <h3 className="h5 text-white">{f[2]}</h3>
                  <p className="opacity-60 mb-0">{f[3]}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="py-5" style={{ background: "rgba(255,255,255,.02)", borderBlock: "1px solid rgba(255,255,255,.06)" }}>
          <div className="container py-lg-4"><div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <span className="badge rounded-pill px-3 py-2 mb-3" style={{ color: "#6ee7b7", background: "rgba(16,185,129,.12)" }}>CONTROL Y RENTABILIDAD</span>
              <h2 className="display-5 text-white mb-4">Deja atrás las hojas de cálculo y los descuadres</h2>
              <p className="opacity-65">Cuando la facturación y el inventario trabajan por separado, terminas vendiendo productos sin existencia, comprando de más o desconociendo cuánto ganas realmente en cada artículo.</p>
              <p className="opacity-65">ProVenta conecta cada venta, compra, ajuste y devolución para que tengas visibilidad total de tu mercancía, tus costos y tus márgenes de ganancia en todo momento.</p>
            </div>
            <div className="col-lg-5 offset-lg-1">
              {["Inventario actualizado con cada venta", "Alertas de existencias mínimas", "Historial de movimientos y kardex", "Control de costos y márgenes de ganancia", "Reportes de rentabilidad por producto"].map(x => (
                <div className="p-3 rounded-3 mb-3 d-flex gap-3" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)" }} key={x}>
                  <i className="bx bx-check-circle fs-4 text-success" />
                  <strong>{x}</strong>
                </div>
              ))}
            </div>
          </div></div>
        </section>

        <section className="container py-5 my-lg-4">
          <div className="text-center mb-5">
            <span className="badge rounded-pill px-3 py-2 mb-3 text-info bg-info bg-opacity-10">FLUJO INTEGRADO</span>
            <h2 className="display-5 text-white">Cómo funciona tu inventario en ProVenta</h2>
            <p className="fs-lg opacity-60">Desde la compra al proveedor hasta el reporte de utilidad, todo queda conectado.</p>
          </div>
          <div className="row g-4">
            {steps.map(s => (
              <div className="col-md-6 col-lg-3" key={s[0]}>
                <div className="h-100 p-4 rounded-4 position-relative" style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
                  <span className="position-absolute end-0 top-0 p-3 opacity-25 fw-bold">{s[0]}</span>
                  <i className={`bx ${s[1]} fs-1 text-info mb-3`} />
                  <h3 className="h5 text-white">{s[2]}</h3>
                  <p className="small opacity-60">{s[3]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-5" style={{ background: "rgba(255,255,255,.02)" }}>
          <div className="container"><div className="row justify-content-center"><div className="col-lg-8">
            <div className="text-center mb-5">
              <span className="badge rounded-pill px-3 py-2 mb-3" style={{ color: "#c4b5fd", background: "rgba(139,92,246,.13)" }}>PREGUNTAS FRECUENTES</span>
              <h2 className="display-5 text-white">Dudas sobre facturación e inventario</h2>
            </div>
            <div className="accordion" id="faqInventario">
              {faqs.map((f, i) => (
                <div className="accordion-item border-0 rounded-4 mb-3 overflow-hidden" style={{ background: "rgba(255,255,255,.04)" }} key={f[0]}>
                  <h3 className="accordion-header">
                    <button className="accordion-button collapsed shadow-none text-white fw-semibold" style={{ background: "transparent" }} type="button" data-bs-toggle="collapse" data-bs-target={`#inv-faq-${i}`}>{f[0]}</button>
                  </h3>
                  <div id={`inv-faq-${i}`} className="accordion-collapse collapse" data-bs-parent="#faqInventario">
                    <div className="accordion-body opacity-70 pt-0">{f[1]}</div>
                  </div>
                </div>
              ))}
            </div>
          </div></div></div>
        </section>

        <section className="py-5" style={{ background: "linear-gradient(135deg,#047857,#0369a1)" }}>
          <div className="container text-center py-4">
            <i className="bx bx-package text-white mb-3" style={{ fontSize: 60 }} />
            <h2 className="display-5 fw-bold text-white">Controla tu inventario y factura más rápido</h2>
            <p className="fs-lg text-white opacity-75 mx-auto mb-4" style={{ maxWidth: 620 }}>Descarga ProVenta, prueba el sistema gratis durante 15 días y lleva facturación, inventario, costos y rentabilidad en un solo lugar.</p>
            <Link to="/como-instalar-proventa/" className="btn btn-light btn-lg px-5 py-3 fw-bold rounded-pill text-success"><i className="bx bx-download me-2" />Descargar gratis</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    <WhatsAppButton />
    <ShareButton />
  </React.Fragment>
);

export default Inventario;
