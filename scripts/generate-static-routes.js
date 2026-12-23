const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const buildDir = path.join(rootDir, "build");
const source = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");

// Rutas estáticas fijas
const baseRoutes = [
  ["android", "App de Facturación para Android en RD | ProVenta", "Factura desde tu celular Android, crea cotizaciones y registra pedidos. Mantén tus ventas sincronizadas con ProVenta estés donde estés.", "monthly", "0.8"],
  ["como-instalar-proventa", "Cómo descargar e instalar ProVenta para Windows", "Aprende cómo descargar e instalar ProVenta para Windows y comienza a gestionar la facturación y el inventario de tu negocio.", "monthly", "0.8"],
  ["pos", "Punto de Venta POS - Fidelización, Promociones y Cobro Rápido | ProVenta", "Sistema Punto de Venta (POS) en República Dominicana: programa de afiliados, ofertas y promociones automáticas, canales de venta PedidosYa y Uber Eats con arqueo por plataforma, impresión silenciosa, Azul y CardNET.", "weekly", "0.9"],
  ["ema", "Ema | Asistente Virtual con Inteligencia Artificial | ProVenta", "Conoce a Ema, el asistente virtual con inteligencia artificial integrado en ProVenta. Software de facturación, sistema POS y gestión de inventario con IA en República Dominicana.", "weekly", "0.9"],
  ["funcionalidades/pos", "Punto de Venta POS - Fidelización, Promociones y Cobro Rápido | ProVenta", "Sistema Punto de Venta (POS) en República Dominicana: programa de afiliados, ofertas y promociones automáticas, canales de venta PedidosYa y Uber Eats con arqueo por plataforma, impresión silenciosa, Azul y CardNET.", "monthly", "0.8"],
  ["funcionalidades/teclas-rapidas", "Teclas Rápidas para Facturación POS | ProVenta", "Agiliza las ventas de tu negocio con teclas rápidas para productos y facturación POS en ProVenta.", "monthly", "0.8"],
  ["funcionalidades/facturacion-electronica", "Facturación Electrónica e-CF con la DGII | ProVenta", "Emite comprobantes fiscales electrónicos e-CF integrados con la DGII desde ProVenta.", "monthly", "0.8"],
  ["funcionalidades/ordenes-de-compra", "Órdenes de Compra y Control de Proveedores | ProVenta", "Crea órdenes de compra multimoneda, genera PDF, registra recepciones, actualiza inventario y controla cuentas por pagar con ProVenta.", "monthly", "0.8"],
  ["funcionalidades/inventario", "Sistema de Facturación e Inventario en RD | ProVenta", "Controla existencias, costos, precios y movimientos de productos. Factura y actualiza tu inventario automáticamente con ProVenta.", "monthly", "0.8"],
  ["proventa-auto", "Software para Talleres Mecánicos | ProVenta Auto", "ProVenta Auto organiza clientes, vehículos, órdenes de servicio, historial, inventario y facturación para talleres mecánicos y negocios automotrices.", "monthly", "0.8"],
  ["por-que-proventa", "¿Por qué elegir ProVenta? | Sistema Completo en RD", "Descubre por qué ProVenta centraliza facturación, inventario, códigos de barras, impresión de etiquetas, créditos, empleados y cierres de caja en un solo sistema.", "monthly", "0.9"],
  ["fuerza-de-venta", "Gestión de Fuerza de Ventas y Vendedores en RD | ProVenta", "Supervisa a tu equipo de vendedores, controla ventas realizadas, metas y comisiones desde ProVenta. Mide el rendimiento comercial de tu negocio en RD.", "monthly", "0.8"],
  ["proventa-reparaciones", "Software para Talleres de Reparación | ProVenta Reparaciones", "Controla cada reparación desde la recepción hasta la factura. Modo rápido y avanzado, presupuestos, repuestos y facturación electrónica e-CF en República Dominicana.", "monthly", "0.8"],
  ["reparaciones", "Software para Talleres de Reparación | ProVenta Reparaciones", "Controla cada reparación desde la recepción hasta la factura. Modo rápido y avanzado, presupuestos, repuestos y facturación electrónica e-CF en República Dominicana.", "monthly", "0.8"],
  ["proventa-kiosko", "ProVenta Kiosko | POS para Tablet Android y Restaurantes", "Convierte una tablet Android en un punto de venta conectado a ProVenta. Toma pedidos, gestiona órdenes abiertas por mesa o barra y factura con comprobantes fiscales sin llenar tu negocio de computadoras.", "monthly", "0.9"],
  ["kiosko", "ProVenta Kiosko | POS para Tablet Android y Restaurantes", "Convierte una tablet Android en un punto de venta conectado a ProVenta. Toma pedidos, gestiona órdenes abiertas por mesa o barra y factura con comprobantes fiscales sin llenar tu negocio de computadoras.", "monthly", "0.9"],
  ["planes", "Planes y precios de ProVenta", "Conoce los planes de ProVenta para facturación, inventario y punto de venta en República Dominicana.", "monthly", "0.9"],
  ["blog", "Blog de facturación, inventario y negocios | ProVenta", "Consejos sobre facturación, inventario, ventas y gestión de negocios en República Dominicana.", "weekly", "0.8"],
  ["registro", "Empieza con ProVenta | Navegador o Windows", "Elige cómo quieres usar ProVenta: crea tu empresa desde tu navegador sin descargar nada o instala la aplicación para Windows.", "monthly", "0.8"],
  ["privacidad", "Política de privacidad | ProVenta", "Consulta la política de privacidad y tratamiento de datos de ProVenta.", "monthly", "0.5"],
  ["privacidad-meta", "Política de privacidad de Meta | ProVenta", "Consulta la política de privacidad aplicable a las integraciones de Meta de ProVenta.", "monthly", "0.5"],
];

const { pathToFileURL } = require("url");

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

// Cargar posts dinámicamente desde src/data/posts.js
async function run() {
  const postsFilePath = path.join(rootDir, "src", "data", "posts.js");
  const postsContent = fs.readFileSync(postsFilePath, "utf8");
  
  // Guardar archivo temporal mjs para importación ESM
  const tempPath = path.join(__dirname, `_temp_posts_static_${Date.now()}.mjs`);
  fs.writeFileSync(tempPath, postsContent);
  const { posts } = await import(pathToFileURL(tempPath).href);
  fs.unlinkSync(tempPath);

  // Crear rutas para todos los posts del blog
  const allRoutes = [...baseRoutes];

  for (const post of posts) {
    const route = `blog/${post.slug}`;
    const title = post.metaTitle || `${post.title} | Blog ProVenta`;
    const description = post.metaDescription || post.excerpt;
    const keywords = Array.isArray(post.keywords) ? post.keywords.join(", ") : (post.keywords || "");
    const image = post.image && post.image.startsWith("http") ? post.image : `https://www.proventa.app${post.image}`;
    const canonical = `https://www.proventa.app/${route}/`;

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
            "@id": canonical
          },
          "headline": post.title,
          "description": description,
          "image": [image],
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

    allRoutes.push([
      route,
      title,
      description,
      "monthly",
      "0.7",
      {
        keywords,
        image,
        schema: schemaData
      }
    ]);
  }

  // 1. Generar HTML estático para cada ruta
  for (const item of allRoutes) {
    const [route, title, description, , , extra] = item;
    const canonical = `https://www.proventa.app/${route}/`;
    
    let html = source
      .replace(/<title>.*?<\/title>/i, `<title>${title}</title>`)
      .replace(/<meta\s+name="description"[\s\S]*?>/i, `<meta name="description" content="${description}">`)
      .replace(/<link\s+rel="canonical"[\s\S]*?>/i, "") // eliminar si ya existe
      .replace("</head>", `<link rel="canonical" href="${canonical}"></head>`);

    if (extra && extra.keywords) {
      html = html.replace("</head>", `<meta name="keywords" content="${extra.keywords}"></head>`);
    }

    if (extra && extra.image) {
      html = html
        .replace("</head>", `<meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${extra.image}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="article"></head>`);
    }

    if (extra && extra.schema) {
      const scriptTag = `<script type="application/ld+json">${JSON.stringify(extra.schema)}</script>`;
      html = html.replace("</head>", `${scriptTag}</head>`);
    }

    const destination = path.join(buildDir, ...route.split("/"));
    fs.mkdirSync(destination, { recursive: true });
    fs.writeFileSync(path.join(destination, "index.html"), html);
  }

  console.log(`Generated ${allRoutes.length} static route entries (including ${posts.length} blog posts).`);

  // 1.1 Rutas de redirección SEO para evitar duplicados o páginas canibalizadas
  const redirects = [
    {
      from: "blog/como-calcular-margen-ganancia-negocio",
      to: "https://www.proventa.app/blog/como-calcular-margen-ganancia-negocio-rd/",
      title: "Cómo calcular el margen de ganancia real en tu negocio | ProVenta"
    },
    {
      from: "blog/guia-comprobantes-compras-gastos-menores-ncf-b11-b13",
      to: "https://www.proventa.app/blog/guia-comprobantes-electronicos-compras-gastos-menores-e41-e43/",
      title: "Guía de Comprobantes Electrónicos E41 y E43: Compras y Gastos Menores en RD | ProVenta"
    }
  ];

  for (const redir of redirects) {
    const redirHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>${redir.title}</title>
  <link rel="canonical" href="${redir.to}">
  <meta http-equiv="refresh" content="0; url=${redir.to}">
  <script>window.location.replace("${redir.to}");</script>
</head>
<body>
  <p>Redirigiendo a <a href="${redir.to}">${redir.to}</a>...</p>
</body>
</html>`;
    const redirDest = path.join(buildDir, ...redir.from.split("/"));
    fs.mkdirSync(redirDest, { recursive: true });
    fs.writeFileSync(path.join(redirDest, "index.html"), redirHtml, "utf8");
    console.log(`🔀 Redirección estática generada: /${redir.from}/ -> ${redir.to}`);
  }

  // 2. Generar/Actualizar sitemap.xml automáticamente
  const today = new Date().toISOString().split("T")[0];
  let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
      xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

<url>
  <loc>https://www.proventa.app/</loc>
  <lastmod>${today}</lastmod>
  <changefreq>weekly</changefreq>
  <priority>1.0</priority>
</url>
`;

  for (const item of allRoutes) {
    const [route, , , changefreq, priority] = item;
    sitemapXml += `<url>
  <loc>https://www.proventa.app/${route}/</loc>
  <lastmod>${today}</lastmod>
  <changefreq>${changefreq || "monthly"}</changefreq>
  <priority>${priority || "0.7"}</priority>
</url>\n`;
  }

  sitemapXml += `</urlset>\n`;

  // Escribir en build/ y en public/
  fs.writeFileSync(path.join(buildDir, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(rootDir, "public", "sitemap.xml"), sitemapXml, "utf8");
  console.log(`✅ sitemap.xml actualizado con ${allRoutes.length + 1} URLs totales.`);
}

run().catch((err) => {
  console.error("Error en generate-static-routes:", err);
  process.exit(1);
});
