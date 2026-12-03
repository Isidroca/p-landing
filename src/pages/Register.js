import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { HelmetProvider } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/buttons/whats-app-button";

const OFFICIAL_WINDOWS_INSTALLER_URL = "https://files.proventa.do/downloads/ProVentaSetup.exe";

const Register = () => {
    const helmetContext = {};
    const [installerUrl, setInstallerUrl] = useState(OFFICIAL_WINDOWS_INSTALLER_URL);
    const [version, setVersion] = useState("");

    useEffect(() => {
        fetch("https://core.proventa.do/api/version")
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                if (!data) return;
                if (typeof data.url_down === "string" && data.url_down.includes("files.proventa.do")) {
                    setInstallerUrl(data.url_down);
                }
                if (data.u_version) {
                    setVersion(data.u_version);
                }
            })
            .catch(() => {});
    }, []);

    return (
        <HelmetProvider context={helmetContext}>
            <Helmet>
                <title>Empieza con ProVenta | Navegador o Windows</title>
                <meta
                    name="description"
                    content="Elige cómo quieres usar ProVenta: crea tu empresa desde tu navegador sin descargar nada o instala la aplicación para Windows."
                />
                <meta name="author" content="Isidro Calderon Abreu" />
                <link rel="canonical" href="https://www.proventa.app/registro/" />
            </Helmet>

            <div className="bg-dark text-light min-vh-100 d-flex flex-column">
                <Header />

                {/* Hero Section */}
                <section className="pt-5 pb-5" style={{ marginTop: "80px" }}>
                    <div className="container text-center pt-2 pt-md-4">
                        <h1 className="display-3 text-white mb-3">Empieza con ProVenta</h1>
                        <p className="lead text-light opacity-75 mb-4 mx-auto" style={{ maxWidth: "700px" }}>
                            Elige cómo quieres usar ProVenta: desde tu navegador o con la aplicación para Windows
                        </p>

                        <div className="row g-4 justify-content-center mt-2 text-start">
                            <div className="col-md-6 col-lg-5">
                                <div
                                    className="rounded-4 p-4 p-lg-5 h-100 d-flex flex-column justify-content-between"
                                    style={{
                                        background: "rgba(37, 99, 235, 0.14)",
                                        border: "1px solid rgba(96, 165, 250, 0.35)",
                                        backdropFilter: "blur(12px)"
                                    }}
                                >
                                    <div>
                                        <span className="badge bg-primary rounded-pill px-3 py-2 mb-3 d-inline-flex align-items-center">
                                            <i className="bx bx-globe me-1"></i>
                                            En la Web · Sin descarga
                                        </span>
                                        <p className="text-light fs-5 mb-4">
                                            Crea tu empresa y empieza tu prueba sin descargar nada
                                        </p>
                                    </div>
                                    <a
                                        href="https://app.proventa.do/#/register"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary btn-lg w-100 py-3 fw-bold d-inline-flex align-items-center justify-content-center shadow-primary"
                                        style={{ borderRadius: "12px" }}
                                    >
                                        <i className="bx bx-globe fs-5 me-2"></i>
                                        Probar desde el navegador
                                    </a>
                                </div>
                            </div>

                            <div className="col-md-6 col-lg-5">
                                <div
                                    className="rounded-4 p-4 p-lg-5 h-100 d-flex flex-column justify-content-between"
                                    style={{
                                        background: "rgba(255, 255, 255, 0.06)",
                                        border: "1px solid rgba(255, 255, 255, 0.14)",
                                        backdropFilter: "blur(12px)"
                                    }}
                                >
                                    <div>
                                        <span
                                            className="badge rounded-pill px-3 py-2 mb-3 d-inline-flex align-items-center text-white"
                                            style={{
                                                background: "rgba(255, 255, 255, 0.14)",
                                                border: "1px solid rgba(255, 255, 255, 0.25)"
                                            }}
                                        >
                                            <i className="bx bxl-windows me-1 text-info"></i>
                                            Aplicación de escritorio
                                        </span>
                                        <p className="text-light opacity-75 fs-5 mb-4">
                                            Instala ProVenta en tu computadora y sigue los pasos para configurar tu empresa
                                        </p>
                                    </div>
                                    <a
                                        href="#windows"
                                        className="btn btn-outline-light btn-lg w-100 py-3 d-inline-flex align-items-center justify-content-center"
                                        style={{ borderRadius: "12px" }}
                                    >
                                        <i className="bx bxl-windows fs-5 me-2 text-info"></i>
                                        Configurar en Windows
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <main className="flex-grow-1 py-5 bg-white text-dark">
                    <div className="container py-lg-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-9">

                                <section id="windows" style={{ scrollMarginTop: "100px" }}>
                                    <div className="bg-light p-4 p-md-5 rounded-4 border mb-5">
                                        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
                                            <div>
                                                <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-2 d-inline-flex align-items-center">
                                                    <i className="bx bxl-windows me-1"></i>
                                                    Instalación para Windows 10 / 11
                                                    {version ? ` · v${version}` : ""}
                                                </span>
                                                <h2 className="h3 fw-bold mb-2">Descarga e instala ProVenta en Windows</h2>
                                                <p className="text-muted mb-0">
                                                    Descarga el instalador oficial vigente y luego sigue los pasos de abajo para registrar y configurar tu empresa.
                                                </p>
                                            </div>
                                            <div className="d-flex flex-column gap-2 flex-shrink-0">
                                                <a
                                                    href={installerUrl}
                                                    className="btn btn-primary btn-lg px-4 py-3 fw-bold d-inline-flex align-items-center justify-content-center"
                                                    style={{ borderRadius: "12px" }}
                                                >
                                                    <i className="bx bx-download fs-5 me-2"></i>
                                                    Descargar instalador Windows
                                                </a>
                                                <Link
                                                    to="/como-instalar-proventa/"
                                                    className="btn btn-outline-secondary btn-sm"
                                                >
                                                    Ver guía de instalación y SmartScreen
                                                </Link>
                                            </div>
                                        </div>
                                    </div>

                                    <h2 className="h1 text-center mb-5 fw-bold">Pasos para el Registro</h2>

                                    <div className="steps py-4">
                                        {/* Step 1 */}
                                        <div className="row mb-5 align-items-center">
                                            <div className="col-md-6 order-md-2">
                                                <div className="position-relative">
                                                    <img
                                                        src="/assets/img/inicio-login-registro.png"
                                                        className="img-fluid rounded-3 shadow-lg border"
                                                        alt="Pantalla de inicio sesión y registro ProVenta"
                                                    />
                                                    <div className="position-absolute top-100 start-50 translate-middle mt-2 d-none d-md-block">
                                                        <span className="badge bg-primary rounded-pill px-3 py-2">Paso 1: Seleccionar Registro</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-6 order-md-1 pe-lg-5">
                                                <div className="d-flex align-items-center mb-3">
                                                    <span className="badge bg-primary rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>1</span>
                                                    <h3 className="h4 mb-0 fw-bold">Inicia el Registro</h3>
                                                </div>
                                                <p className="text-muted lead fs-6">
                                                    Al abrir ProVenta por primera vez, verás la pantalla de Bienvenida. Haz clic en la pestaña <strong>"REGÍSTRATE"</strong> en la parte superior derecha para comenzar a crear tu cuenta de administrador.
                                                </p>
                                                <ul className="list-unstyled small text-muted">
                                                    <li><i className="bx bx-check text-success me-2"></i> Crea tu usuario de acceso</li>
                                                    <li><i className="bx bx-check text-success me-2"></i> Define tu contraseña segura</li>
                                                </ul>
                                            </div>
                                        </div>

                                        {/* Step 2 */}
                                        <div className="row mb-5 align-items-center">
                                            <div className="col-md-6">
                                                <div className="position-relative">
                                                    <img
                                                        src="/assets/img/registro-empesa-proventa.png"
                                                        className="img-fluid rounded-3 shadow-lg border"
                                                        alt="Formulario de registro de datos de empresa"
                                                    />
                                                    <div className="position-absolute top-100 start-50 translate-middle mt-2 d-none d-md-block">
                                                        <span className="badge bg-primary rounded-pill px-3 py-2">Paso 2: Datos del Negocio</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-6 ps-lg-5 mt-5 mt-md-0">
                                                <div className="d-flex align-items-center mb-3">
                                                    <span className="badge bg-primary rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>2</span>
                                                    <h3 className="h4 mb-0 fw-bold">Configura tu Empresa</h3>
                                                </div>
                                                <p className="text-muted">
                                                    Una vez creado tu usuario, se abrirá la ventana de <strong>"Datos de la Empresa"</strong>. Aquí es donde personalizas el sistema con la información de tu negocio que aparecerá en tus facturas.
                                                </p>
                                                <div className="bg-light p-3 rounded-3 border-start border-primary border-4 mb-3">
                                                    <h5 className="h6 fw-bold mb-2">Información Requerida:</h5>
                                                    <ul className="list-unstyled small mb-0">
                                                        <li><strong>Nombre de la Empresa:</strong> Como quieres que te identifiquen.</li>
                                                        <li><strong>Tu Email:</strong> Importante para gentionar tu cuenta.</li>
                                                        <li><strong>Elije un plan:</strong> Elige el que mejor se adapte a tus necesidades.</li>
                                                        <li><strong>Contraseña:</strong> Crea una contraseña segura para acceder.</li>
                                                        <li><strong>Confirma tu contraseña:</strong> Confirma la contraseña.</li>
                                                    </ul>
                                                </div>
                                                <p className="small text-muted italic">
                                                    * Puedes cambiar estos datos más adelante desde la configuración del sistema.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Step 3 */}
                                        <div className="row mb-5 align-items-center">
                                            <div className="col-md-5 text-center order-md-2">
                                                <div className="p-4 bg-primary-subtle rounded-4 mb-4 mb-md-0 shadow-sm border border-primary-subtle">
                                                    <i className="bx bx-check-double display-1 text-primary"></i>
                                                </div>
                                            </div>
                                            <div className="col-md-7 order-md-1 pe-lg-5">
                                                <div className="d-flex align-items-center mb-3">
                                                    <span className="badge bg-primary rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px" }}>3</span>
                                                    <h3 className="h4 mb-0 fw-bold">¡Listo para Vender!</h3>
                                                </div>
                                                <p className="text-muted">
                                                    Al completar los datos de tu empresa, el sistema te llevará directamente al <strong>Tablero Principal (Dashboard)</strong>. Desde aquí podrás comenzar a registrar tus productos, gestionar tus inventarios y realizar tu primera venta.
                                                </p>
                                                <div className="alert alert-success border-0 small">
                                                    <i className="bx bx-bulb me-2"></i>
                                                    <strong>Consejo:</strong> Lo primero que te recomendamos es ir al módulo de <strong>Productos</strong> para cargar tu inventario inicial.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <hr className="my-5" />

                                {/* Support Section */}
                                <section className="bg-light p-4 p-md-5 rounded-4 border text-center">
                                    <h2 className="h3 fw-bold mb-3">¿Necesitas ayuda con el registro?</h2>
                                    <p className="text-muted mb-4">
                                        Si tienes alguna duda durante el proceso de configuración, nuestro equipo técnico está listo para asistirte de manera remota.
                                    </p>
                                    <div className="d-flex flex-wrap justify-content-center gap-3">
                                        <a href="https://wa.me/18097874963" className="btn btn-outline-primary px-4">
                                            <i className="bx bxl-whatsapp me-2"></i> WhatsApp Soporte
                                        </a>
                                        <a href="mailto:ayuda.proventa@gmail.com" className="btn btn-outline-secondary px-4">
                                            <i className="bx bx-envelope me-2"></i> correo soporte
                                        </a>
                                    </div>
                                </section>

                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
                <WhatsAppButton />
            </div>
        </HelmetProvider>
    );
};

export default Register;
