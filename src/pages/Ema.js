import React from "react";
import { Helmet } from "react-helmet";
import { HelmetProvider } from "react-helmet-async";
import Header from "../components/Header";
import Footer from "../components/Footer";
import EmaSection from "../components/EmaSection";
import WhatsAppButton from "../components/buttons/whats-app-button";

function Ema() {
  const helmetContext = {};
  const pageTitle = "Ema | Asistente Virtual con Inteligencia Artificial | ProVenta";
  const pageDescription =
    "Conoce a Ema, el asistente virtual con inteligencia artificial integrado en ProVenta. Software de facturación, sistema POS y gestión de inventario con IA en República Dominicana.";
  const pageUrl = "https://www.proventa.app/ema/";
  const ogImage = "https://www.proventa.app/assets/img/ema/ema-dashboard-proventa.webp";

  return (
    <HelmetProvider context={helmetContext}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta
          name="keywords"
          content="software de facturación con inteligencia artificial, sistema POS con inteligencia artificial, asistente virtual para negocios, gestión de inventario con inteligencia artificial, software empresarial con IA en República Dominicana, Ema ProVenta"
        />
        <meta name="author" content="Isidro Calderon Abreu" />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Ema — Asistente IA de ProVenta",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web, Windows, Android",
            url: pageUrl,
            image: ogImage,
            description: pageDescription,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "DOP",
              description: "Prueba Ema con 15 consultas gratuitas al registrarte en ProVenta.",
            },
          })}
        </script>
      </Helmet>

      <div className="App bg-dark">
        <Header dark={true} />
        <main className="page-wrapper" style={{ paddingTop: "76px" }}>
          <EmaSection headingAs="h1" showPageLink={false} />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </HelmetProvider>
  );
}

export default Ema;
