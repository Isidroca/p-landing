import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { HelmetProvider } from "react-helmet-async";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/buttons/whats-app-button";
import MarginCalculator from "../components/MarginCalculator";
import { posts } from "../data/posts";

const SLUG_REDIRECTS = {
    "como-calcular-margen-ganancia-negocio": "como-calcular-margen-ganancia-negocio-rd"
};

const SPANISH_MONTHS = {
    enero: "01",
    febrero: "02",
    marzo: "03",
    abril: "04",
    mayo: "05",
    junio: "06",
    julio: "07",
    agosto: "08",
    septiembre: "09",
    octubre: "10",
    noviembre: "11",
    diciembre: "12"
};

function toIsoDate(dateStr) {
    if (!dateStr) return undefined;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
    const match = dateStr.toLowerCase().match(/(\d{1,2})\s+de\s+([a-záéíóú]+),?\s+(\d{4})/);
    if (!match) return dateStr;
    const day = match[1].padStart(2, "0");
    const month = SPANISH_MONTHS[match[2]];
    const year = match[3];
    return month ? `${year}-${month}-${day}` : dateStr;
}

function splitContentAtMiddle(html) {
    if (!html) return [html, ""];
    const headingRegex = /<h3\b[^>]*>/gi;
    const positions = [];
    let match;
    while ((match = headingRegex.exec(html)) !== null) {
        positions.push(match.index);
    }
    if (positions.length < 2) {
        return [html, ""];
    }
    const splitIndex = positions[Math.floor(positions.length / 2)];
    return [html.slice(0, splitIndex), html.slice(splitIndex)];
}

const BlogPost = () => {
    const { slug } = useParams();

    if (slug && SLUG_REDIRECTS[slug]) {
        return <Navigate to={`/blog/${SLUG_REDIRECTS[slug]}`} replace />;
    }

    const post = posts.find((p) => p.slug === slug);
    const helmetContext = {};

    if (!post) {
        return <Navigate to="/blog" />;
    }

    const metaTitle = post.metaTitle || `${post.title} | Blog ProVenta`;
    const metaDescription = post.metaDescription || post.excerpt;
    const keywordsStr = Array.isArray(post.keywords) ? post.keywords.join(", ") : (post.keywords || "");
    const canonicalUrl = `https://www.proventa.app/blog/${post.slug}/`;
    const imageUrl = post.image && post.image.startsWith("http") ? post.image : `https://www.proventa.app${post.image}`;
    const isoDate = toIsoDate(post.date);

    const schemaData = post.schemaJsonLd
        ? {
              ...post.schemaJsonLd,
              datePublished: toIsoDate(post.schemaJsonLd.datePublished) || isoDate
          }
        : {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": canonicalUrl
              },
              "headline": post.title,
              "description": metaDescription,
              "image": [imageUrl],
              "datePublished": isoDate,
              "author": {
                  "@type": "Organization",
                  "name": "Equipo ProVenta",
                  "url": "https://www.proventa.app"
              },
              "publisher": {
                  "@type": "Organization",
                  "name": "ProVenta",
                  "logo": {
                      "@type": "ImageObject",
                      "url": "https://www.proventa.app/assets/img/logo-bg-black.png"
                  }
              }
          };

    const [firstPart, secondPart] = splitContentAtMiddle(post.content);
    const hasInlineCalculator =
        post.slug === "como-calcular-margen-ganancia-negocio-rd" &&
        firstPart.includes("<!-- MARGIN_CALCULATOR -->");
    const [beforeCalc, afterCalc] = hasInlineCalculator
        ? firstPart.split("<!-- MARGIN_CALCULATOR -->")
        : [firstPart, ""];
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${post.title} ${canonicalUrl}`)}`;
    const supportUrl = `https://wa.me/18097874963?text=${encodeURIComponent(
        `Hola, leí el artículo "${post.title}" y quiero información sobre ProVenta.`
    )}`;

    return (
        <HelmetProvider context={helmetContext}>
            <Helmet>
                <title>{metaTitle}</title>
                <meta name="description" content={metaDescription} />
                {keywordsStr && <meta name="keywords" content={keywordsStr} />}
                <link rel="canonical" href={canonicalUrl} />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="article" />
                <meta property="og:title" content={metaTitle} />
                <meta property="og:description" content={metaDescription} />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:image" content={imageUrl} />
                <meta property="og:site_name" content="ProVenta" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={metaTitle} />
                <meta name="twitter:description" content={metaDescription} />
                <meta name="twitter:image" content={imageUrl} />

                {/* Google Structured Data JSON-LD */}
                <script type="application/ld+json">
                    {JSON.stringify(schemaData)}
                </script>
            </Helmet>

            <div className="bg-dark text-light min-vh-100 d-flex flex-column">
                <Header />

                {/* Article Header */}
                <section className="pt-5 pb-4 pb-lg-5" style={{ marginTop: "80px" }}>
                    <div className="container pt-2 pt-md-4">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb mb-4">
                                <li className="breadcrumb-item"><Link to="/blog/" className="text-light opacity-50">Blog</Link></li>
                                <li className="breadcrumb-item active text-white" aria-current="page">{post.category}</li>
                            </ol>
                        </nav>
                        <h1 className="display-4 text-white mb-4">{post.title}</h1>
                        <div className="d-flex align-items-center mb-5 text-light opacity-75">
                            <span className="me-3">
                                <i className="bx bx-calendar me-1 text-primary"></i>
                                {post.date}
                            </span>
                            <span className="badge bg-primary rounded-pill">{post.category}</span>
                        </div>
                    </div>
                </section>

                {/* Article Content */}
                <article className="bg-white text-dark py-5">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-lg-8">
                                <img
                                    src={post.image}
                                    className="img-fluid rounded-4 shadow-sm mb-5"
                                    alt={post.title}
                                />
                                {hasInlineCalculator ? (
                                    <>
                                        <div
                                            className="blog-content fs-lg lh-base pb-2"
                                            dangerouslySetInnerHTML={{ __html: beforeCalc }}
                                        />
                                        <MarginCalculator />
                                        {afterCalc && (
                                            <div
                                                className="blog-content fs-lg lh-base pb-3"
                                                dangerouslySetInnerHTML={{ __html: afterCalc }}
                                            />
                                        )}
                                    </>
                                ) : (
                                    <div
                                        className="blog-content fs-lg lh-base pb-3"
                                        dangerouslySetInnerHTML={{ __html: firstPart }}
                                    />
                                )}

                                {secondPart && (
                                    <>
                                        {/* Mid-article conversion CTA */}
                                        <div className="p-4 my-4 rounded-4 border border-primary border-opacity-25 bg-light d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                                            <div>
                                                <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill mb-2">
                                                    15 días gratis · Sin tarjeta
                                                </span>
                                                <h3 className="h5 fw-bold mb-1">¿Quieres aplicarlo hoy en tu negocio?</h3>
                                                <p className="small text-muted mb-0">
                                                    Crea tu empresa en ProVenta directo desde tu navegador o instálalo en Windows.
                                                </p>
                                            </div>
                                            <div className="d-flex flex-wrap gap-2 flex-shrink-0">
                                                <a
                                                    href="https://app.proventa.do/#/register"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-primary btn-sm px-3 py-2 fw-semibold"
                                                >
                                                    <i className="bx bx-globe me-1"></i>
                                                    Probar en navegador
                                                </a>
                                                <Link
                                                    to="/registro/"
                                                    className="btn btn-outline-primary btn-sm px-3 py-2"
                                                >
                                                    Guía para empezar
                                                </Link>
                                            </div>
                                        </div>

                                        <div
                                            className="blog-content fs-lg lh-base pb-4"
                                            dangerouslySetInnerHTML={{ __html: secondPart }}
                                        />
                                    </>
                                )}

                                {/* End-of-article conversion CTA */}
                                <div
                                    className="p-4 p-md-5 my-4 rounded-4 text-white"
                                    style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #1e40af 100%)" }}
                                >
                                    <span className="badge bg-primary rounded-pill px-3 py-2 mb-3">
                                        Prueba gratis 15 días
                                    </span>
                                    <h2 className="h3 text-white fw-bold mb-2">
                                        Lleva el control de tus ventas e inventario con ProVenta
                                    </h2>
                                    <p className="text-light opacity-75 mb-4">
                                        Empieza ahora desde tu navegador sin descargar nada o configura la aplicación para Windows en minutos.
                                    </p>
                                    <div className="d-flex flex-column flex-sm-row flex-wrap gap-3">
                                        <a
                                            href="https://app.proventa.do/#/register"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary btn-lg px-4 fw-bold d-inline-flex align-items-center justify-content-center"
                                        >
                                            <i className="bx bx-globe me-2"></i>
                                            Probar desde el navegador
                                        </a>
                                        <Link
                                            to="/registro/"
                                            className="btn btn-outline-light btn-lg px-4 d-inline-flex align-items-center justify-content-center"
                                        >
                                            Guía para empezar
                                        </Link>
                                    </div>
                                </div>

                                <hr className="my-5" />

                                {/* Post Footer */}
                                <div className="p-4 bg-secondary bg-opacity-10 border rounded-4 d-flex align-items-center justify-content-between flex-wrap gap-3">
                                    <div className="d-flex align-items-center">
                                        <div className="bg-primary rounded-circle p-2 me-3">
                                            <img src="/assets/img/logo-bg-black.png" width="30" alt="ProVenta" />
                                        </div>
                                        <div>
                                            <h5 className="mb-0">Equipo ProVenta</h5>
                                            <p className="small text-muted mb-0">Expertos en tecnología para negocios en RD.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex flex-wrap gap-2">
                                        <a
                                            href={supportUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-success btn-sm rounded-pill px-3"
                                        >
                                            <i className="bx bxl-whatsapp me-1"></i>
                                            Hablar con soporte
                                        </a>
                                        <a
                                            href={shareUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-outline-dark btn-sm rounded-pill px-3"
                                        >
                                            <i className="bx bx-share-alt me-1"></i>
                                            Compartir post
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>

                <Footer />
            </div>
            <WhatsAppButton />
        </HelmetProvider>
    );
};

export default BlogPost;
