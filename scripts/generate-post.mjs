import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const TOPICS = [
  { category: "Cómo lo hago", topic: "Cómo crear una factura en dólares en ProVenta" },
  { category: "Finanzas", topic: "Cómo calcular el margen de ganancia en tu negocio" },
  { category: "En RD", topic: "Cómo funciona la facturación electrónica (e-CF) en República Dominicana" },
  { category: "Cómo lo hago", topic: "Cómo configurar múltiples cajas en ProVenta" },
  { category: "Finanzas", topic: "Cómo controlar los gastos operativos de tu negocio con un POS" },
  { category: "En RD", topic: "Qué es el ITBIS y cómo aplicarlo correctamente en tu POS" },
  { category: "Cómo lo hago", topic: "Cómo hacer un cierre de caja correctamente en ProVenta" },
  { category: "Finanzas", topic: "Cómo leer los reportes de ventas para tomar mejores decisiones" },
  { category: "En RD", topic: "Registro Mercantil y RNC: qué necesitas para formalizar tu negocio en RD" },
  { category: "Cómo lo hago", topic: "Cómo agregar productos con variantes en ProVenta" },
  { category: "Finanzas", topic: "Diferencia entre flujo de caja y ganancia neta" },
  { category: "En RD", topic: "Cómo evitar multas de la DGII con una buena gestión fiscal" },
  { category: "Cómo lo hago", topic: "Cómo gestionar devoluciones y cambios en ProVenta" },
  { category: "Finanzas", topic: "Cómo fijar precios competitivos sin perder rentabilidad" },
  { category: "En RD", topic: "Ventajas de los comprobantes fiscales electrónicos para PyMEs dominicanas" },
  // Nuevos temas para ampliar el catálogo y evitar saturación
  { category: "Cómo lo hago", topic: "Cómo gestionar el inventario por lotes y fechas de vencimiento en ProVenta" },
  { category: "Finanzas", topic: "Estrategias para reducir el inventario muerto o de lenta rotación en tu negocio" },
  { category: "En RD", topic: "Comprobantes de compras y gastos menores (NCF B11 y B13) en República Dominicana" },
  { category: "Cómo lo hago", topic: "Cómo imprimir etiquetas de código de barras desde tu sistema POS" },
  { category: "Finanzas", topic: "Cómo calcular el punto de equilibrio para saber cuánto necesitas vender cada mes" },
  { category: "En RD", topic: "Retenciones de ITBIS y del Impuesto Sobre la Renta (ISR) para pequeños comerciantes" },
  { category: "Cómo lo hago", topic: "Cómo aplicar descuentos y promociones en caja sin descuadrar el inventario" },
  { category: "Finanzas", topic: "Importancia de separar las finanzas personales de las finanzas del negocio" },
  { category: "En RD", topic: "Obligaciones laborales y TSS: lo que un emprendedor en RD debe saber antes de contratar" },
  { category: "Cómo lo hago", topic: "Cómo configurar permisos de cajeros para evitar fraudes en el punto de venta" },
  { category: "Finanzas", topic: "Cómo auditar la caja y detectar fugas de dinero en tu negocio comercial" },
  { category: "En RD", topic: "Cómo preparar el formato de envío de datos 606 y 607 para la DGII sin errores" },
  { category: "Cómo lo hago", topic: "Cómo gestionar cuentas por cobrar y ventas a crédito en ProVenta" },
  { category: "Finanzas", topic: "Mejores prácticas para negociar plazos y precios con distribuidores y suplidores" },
  { category: "En RD", topic: "Transformación digital para colmados, minimarkets y tiendas de conveniencia en RD" }
];

// 1. Cargar posts actuales para verificar temas ya tratados
const postsFile = path.join(ROOT, 'src/data/posts.js');
const currentSource = fs.readFileSync(postsFile, 'utf8');

const tempFileInit = path.join(__dirname, `_temp_posts_init_${Date.now()}.mjs`);
fs.writeFileSync(tempFileInit, currentSource);
const { posts: existingPosts } = await import(tempFileInit);
fs.unlinkSync(tempFileInit);

// 2. Lee o crea topic-index.json y buscar el siguiente tema no cubierto
const indexFile = path.join(__dirname, 'topic-index.json');
let indexData = { index: 0 };
if (fs.existsSync(indexFile)) {
  indexData = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
}

// Función para normalizar texto para comparación
function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, " ")
    .trim();
}

// Comprobar si un tema ya está cubierto en los posts existentes
function isTopicAlreadyCovered(topicStr, posts) {
  const normTopic = normalizeText(topicStr);
  const words = normTopic.split(/\s+/).filter(w => w.length > 3 && !['como', 'para', 'este', 'esta', 'todo', 'sobre'].includes(w));
  
  return posts.some(p => {
    const normTitle = normalizeText(p.title);
    const normSlug = normalizeText(p.slug.replace(/-/g, ' '));
    
    // Si contiene la frase casi completa o la mayoría de palabras clave del tema
    if (normTitle.includes(normTopic) || normSlug.includes(normTopic)) return true;
    
    const matchingWords = words.filter(w => normTitle.includes(w) || normSlug.includes(w));
    return matchingWords.length >= Math.max(3, Math.ceil(words.length * 0.75));
  });
}

// Buscar el siguiente índice que no esté repetido
let targetIndex = indexData.index;
let selectedTopicObj = null;
let attempts = 0;

while (attempts < TOPICS.length) {
  const candidate = TOPICS[targetIndex % TOPICS.length];
  if (!isTopicAlreadyCovered(candidate.topic, existingPosts)) {
    selectedTopicObj = candidate;
    break;
  } else {
    console.log(`⏩ Saltando tema ya existente: "${candidate.topic}"`);
    targetIndex++;
    attempts++;
  }
}

if (!selectedTopicObj) {
  console.log("ℹ️ Todos los temas predefinidos ya fueron publicados en el blog.");
  console.log("Generando dinámicamente un tema nuevo que no se haya tratado aún...");
  selectedTopicObj = {
    category: "Finanzas",
    topic: "Estrategias avanzadas de rentabilidad y gestión comercial para PyMEs dominicanas"
  };
}

const { category, topic } = selectedTopicObj;
console.log(`📌 Seleccionado para generar (índice ${targetIndex}): "${topic}" (${category})`);

// 3. Construir la fecha
const today = new Date();
const months = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const dateStr = `${today.getDate()} de ${months[today.getMonth()]}, ${today.getFullYear()}`;

// 4. Imagen por defecto según categoría
const imageMap = {
  "Cómo lo hago": "/assets/img/blog/default-como-lo-hago.jpg",
  "Finanzas": "/assets/img/blog/default-finanzas.jpg",
  "En RD": "/assets/img/blog/default-en-rd.jpg"
};
const imageDefault = imageMap[category] || "/assets/img/blog/default-como-lo-hago.jpg";

// 5. Llamar a Gemini API
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error('GEMINI_API_KEY no está definida');

const existingSlugs = existingPosts.map(p => p.slug).join(', ');
const existingTitles = existingPosts.map(p => `"${p.title}"`).slice(0, 15).join(', ');

const prompt = `Eres un experto en SEO, redacción comercial y tecnología para pequeñas y medianas empresas en República Dominicana. 
Escribe un artículo de blog completo en español (dominicano, natural y amigable) sobre el siguiente tema: "${topic}"

El artículo es para el blog de ProVenta, un software POS (punto de venta) dominicano para Windows y Android (https://www.proventa.app).
Categoría del artículo: "${category}"

IMPORTANTE - EVITAR DUPLICADOS SEO:
Ya existen artículos con los siguientes slugs y títulos en el blog:
Slugs existentes: ${existingSlugs}
Títulos existentes: ${existingTitles}
El slug generado DEBE SER ÚNICO y no coincidir con ninguno de los anteriores.

Devuelve ÚNICAMENTE un JSON válido con este formato exacto (sin markdown, sin texto extra antes o después):
{
  "slug": "url-amigable-en-minusculas-con-guiones-unica",
  "title": "Título completo del artículo aquí",
  "metaTitle": "Título SEO impactante con ProVenta (máx 60 caracteres)",
  "metaDescription": "Meta descripción atractiva con llamado a la acción (máx 155 caracteres)",
  "keywords": ["palabra clave 1", "palabra clave 2", "palabra clave 3", "palabra clave 4"],
  "imageKeywords": "2 to 4 english search terms describing a professional photo for this article",
  "excerpt": "Resumen claro de 1-2 oraciones del artículo",
  "date": "${dateStr}",
  "category": "${category}",
  "image": "${imageDefault}",
  "schemaJsonLd": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.proventa.app/blog/{slug}/"
    },
    "headline": "{title}",
    "description": "{metaDescription}",
    "image": ["https://www.proventa.app${imageDefault}"],
    "datePublished": "${dateStr}",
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
  },
  "content": "<p>Contenido HTML completo aquí...</p>"
}

Requisitos del contenido:
- Slug en minúsculas separado por guiones (sin tildes ni caracteres especiales) y ABSOLUTAMENTE ÚNICO.
- metaTitle no debe superar los 60 caracteres.
- metaDescription no debe superar los 155 caracteres e incluir una llamada a la acción.
- keywords debe contener entre 3 y 5 palabras clave relevantes para búsquedas en RD.
- imageKeywords debe ser una cadena breve en INGLÉS (2 a 4 palabras clave visuales, ej. 'retail point of sale store', 'financial accounting money', 'inventory warehouse shelves') adecuada para buscar una fotografía en Unsplash.
- schemaJsonLd debe ser un objeto válido BlogPosting con los datos reales completados.
- El contenido HTML debe tener entre 600-900 palabras con etiquetas h3, p, ul/li, mencionando ProVenta naturalmente 2-3 veces.
- NO incluir h1 ni h2 en content.`;

console.log(`🔄 Generando post sobre: "${topic}" (${category})`);
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.proventa.app/blog/{slug}/"
    },
    "headline": "{title}",
    "description": "{metaDescription}",
    "image": ["https://www.proventa.app${imageDefault}"],
    "datePublished": "${dateStr}",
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
  },
  "content": "<p>Contenido HTML completo aquí...</p>"
}

Requisitos del contenido:
- Slug en minúsculas separado por guiones (sin tildes ni caracteres especiales).
- metaTitle no debe superar los 60 caracteres.
- metaDescription no debe superar los 155 caracteres e incluir una llamada a la acción.
- keywords debe contener entre 3 y 5 palabras clave relevantes para búsquedas en RD.
- imageKeywords debe ser una cadena breve en INGLÉS (2 a 4 palabras clave visuales, ej. 'retail point of sale store', 'financial accounting money', 'inventory warehouse shelves') adecuada para buscar una fotografía en Unsplash.
- schemaJsonLd debe ser un objeto válido BlogPosting con los datos reales completados.
- El contenido HTML debe tener entre 600-900 palabras con etiquetas h3, p, ul/li, mencionando ProVenta naturalmente 2-3 veces.
- NO incluir h1 ni h2 en content.`;

console.log(`🔄 Generando post sobre: "${topic}" (${category})`);

async function getSupportedModels(apiKey) {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (res.ok) {
      const data = await res.json();
      const supported = (data.models || [])
        .filter(m => {
          const isGenerateContent = m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent');
          const name = m.name.toLowerCase();
          // Excluir modelos de voz (tts), embeddings, o imagen
          const isText = !name.includes('tts') && !name.includes('embedding') && !name.includes('imagen');
          return isGenerateContent && isText;
        })
        .map(m => m.name.replace(/^models\//, ''))
        .sort((a, b) => {
          // Priorizar modelos gemini oficiales sobre gemma
          const aIsGemini = a.startsWith('gemini');
          const bIsGemini = b.startsWith('gemini');
          if (aIsGemini && !bIsGemini) return -1;
          if (!aIsGemini && bIsGemini) return 1;
          return 0;
        });
      console.log(`📋 Modelos de texto encontrados (${supported.length}):\n`, supported.join(', '));
      return supported;
    }
  } catch (e) {
    console.warn(`No se pudo listar modelos: ${e.message}`);
  }
  return ['gemini-3.8-flash'];
}

async function generateContentWithRetry(prompt, apiKey) {
  const models = await getSupportedModels(apiKey);

  for (const model of models) {
    console.log(`\n🎯 Probando con modelo: ${model}...`);
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        console.log(`📡 Solicitando a ${model} (intento ${attempt}/2)...`);
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                response_mime_type: "application/json"
              }
            })
          }
        );

        if (res.ok) {
          console.log(`✨ ¡Éxito con el modelo ${model}!`);
          return await res.json();
        }

        const errText = await res.text();
        console.warn(`⚠️ Modelo ${model} respondió con status ${res.status}`);

        // Si es 503 o 429, probamos una vez más o pasamos rápido al siguiente modelo
        if (res.status === 503 || res.status === 429) {
          if (attempt === 1) {
            console.log(`⏳ Esperando 4s antes de probar otro modelo...`);
            await new Promise((r) => setTimeout(r, 4000));
            continue;
          }
          break;
        }

        if (res.status === 404 || res.status === 400) {
          break; // Incompatible o no disponible, probar el siguiente modelo
        }

        throw new Error(`Gemini API error ${res.status}: ${errText}`);
      } catch (err) {
        console.warn(`Aviso con ${model}: ${err.message}`);
        break;
      }
    }
  }
  throw new Error("No fue posible generar el post con ninguno de los modelos devueltos por Google.");
}

const data = await generateContentWithRetry(prompt, apiKey);

// Unir todas las partes de texto devueltas
const candidate = data.candidates && data.candidates[0];
if (!candidate || !candidate.content || !candidate.content.parts) {
  throw new Error(`Respuesta inválida de la API: ${JSON.stringify(data)}`);
}

let fullText = candidate.content.parts
  .map(p => p.text || '')
  .join('\n')
  .trim();

// Extraer el bloque JSON más externo
let jsonMatch = fullText.match(/\{[\s\S]*\}/);
if (!jsonMatch) {
  // Limpiar posibles code blocks
  fullText = fullText.replace(/^```json\n?/, '').replace(/^```\n?/, '').replace(/\n?```$/, '').trim();
  jsonMatch = fullText.match(/\{[\s\S]*\}/);
}

if (!jsonMatch) {
  throw new Error(`No se encontró un bloque JSON válido en la respuesta del modelo:\n${fullText}`);
}

const newPost = JSON.parse(jsonMatch[0]);

// 5. Resolución Dinámica y Variada de Imágenes (Sin repetición)
async function resolvePostImage(post, existingPosts) {
  // Historial de imágenes usadas recientemente (últimos 10 artículos)
  const recentImages = (existingPosts || []).slice(0, 10).map(p => p.image).filter(Boolean);

  // Pool A: Capturas de manuales y software POS (únicamente para guías prácticas "Cómo lo hago" del software)
  const manualPool = [
    "/assets/img/blog/manuales/cierre_caja.png",
    "/assets/img/blog/manuales/crear_factura_en_dolares.png",
    "/assets/img/blog/manuales/ffbb5faf5fef644dbdde6b210b86744.png",
    "/assets/img/blog/manuales/registro_impuestos.png",
    "/assets/img/blog/configuracion-productos-teclas-rapidas.png",
    "/assets/img/android/pantalla_generar_nueva_factura_android.jpeg",
    "/assets/img/android/factura_detalle_android.jpeg",
    "/assets/img/android/listado_productos_con_imagenes.jpeg",
    "/assets/img/android/dashboard_android_kpis.jpeg",
    "/assets/img/android/opciones_imprimir_android_pdf_impresora_compartir.jpeg",
    "/assets/img/pantalla_facturacion.png",
    "/assets/img/pantalla_facturacion_claro.png",
    "/assets/img/factura-vista-previa.png",
    "/assets/img/inventario.png",
    "/assets/img/dashboard.png"
  ];

  // Pool B: Finanzas, rentabilidad, contabilidad, precios, flujo de caja
  const financePool = [
    "/assets/img/blog/01.jpg",
    "/assets/img/blog/03.jpg",
    "/assets/img/blog/05.jpg",
    "/assets/img/blog/07.jpg",
    "/assets/img/facturacion_pos.png",
    "/assets/img/facturacion_para_pymes_de_productos_y_servicios.png",
    "/assets/img/android/dashboard_android_kpis.jpeg",
    "/assets/img/dashboard.png"
  ];

  // Pool C: Negocios en RD, DGII, e-CF, comercios dominicanos
  const dominicanBizPool = [
    "/assets/img/colmados.jpg",
    "/assets/img/supermercados_pos_high.png",
    "/assets/img/ferreteria_pos_high.png",
    "/assets/img/autopartes.jpg",
    "/assets/img/autopartes_pos_high.png",
    "/assets/img/salon_pos_high.png",
    "/assets/img/spa.jpg",
    "/assets/img/blog/02.jpg",
    "/assets/img/blog/04.jpg",
    "/assets/img/blog/06.jpg",
    "/assets/img/blog/08.jpg",
    "/assets/img/blog/09.jpg"
  ];

  // Determinar el pool correspondiente
  let candidatePool = [];
  if (post.category === "Cómo lo hago") {
    candidatePool = manualPool;
  } else if (post.category === "Finanzas") {
    candidatePool = financePool;
  } else {
    candidatePool = dominicanBizPool;
  }

  // Filtrar solo las imágenes que realmente existan en el disco
  const availableImages = candidatePool.filter(imgPath => {
    const fullDiskPath = path.join(ROOT, 'public', imgPath.replace(/^\//, ''));
    return fs.existsSync(fullDiskPath);
  });

  if (availableImages.length > 0) {
    // Priorizar imágenes que NO se hayan usado en los últimos posts
    const unusedImages = availableImages.filter(img => !recentImages.includes(img));
    const poolToSelectFrom = unusedImages.length > 0 ? unusedImages : availableImages;

    // Seleccionar determinísticamente según el slug para mantener consistencia, o la que tenga menos usos
    const slugHash = Math.abs(post.slug.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0));
    const selected = poolToSelectFrom[slugHash % poolToSelectFrom.length];
    console.log(`🎨 Imagen seleccionada del pool (${post.category}): ${selected} (de ${poolToSelectFrom.length} opciones disponibles sin repetición)`);
    return selected;
  }

  return "/assets/img/blog/01.jpg";
}

// Asignar imagen resuelta al nuevo post
newPost.image = await resolvePostImage(newPost, existingPosts);

// Actualizar imagen dentro de schemaJsonLd para concordancia SEO
if (newPost.schemaJsonLd) {
  newPost.schemaJsonLd.image = [
    newPost.image.startsWith('http') ? newPost.image : `https://www.proventa.app${newPost.image}`
  ];
}

// 6. Función para serializar un post al formato del archivo posts.js
function serializePost(post) {
  const contentEscaped = post.content
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\${/g, '\\${');
  
  const metaTitle = post.metaTitle ? `,\n    metaTitle: ${JSON.stringify(post.metaTitle)}` : '';
  const metaDescription = post.metaDescription ? `,\n    metaDescription: ${JSON.stringify(post.metaDescription)}` : '';
  const keywords = post.keywords ? `,\n    keywords: ${JSON.stringify(post.keywords)}` : '';
  const schemaJsonLd = post.schemaJsonLd ? `,\n    schemaJsonLd: ${JSON.stringify(post.schemaJsonLd, null, 6).trim()}` : '';

  return `  {
    slug: ${JSON.stringify(post.slug)},
    title: ${JSON.stringify(post.title)}${metaTitle}${metaDescription}${keywords},
    excerpt: ${JSON.stringify(post.excerpt)},
    date: ${JSON.stringify(post.date)},
    category: ${JSON.stringify(post.category)},
    image: ${JSON.stringify(post.image)}${schemaJsonLd},
    content: \`${contentEscaped}\`
  }`;
}

// 6. Verificar que el nuevo slug no exista ya; si existe, agregar sufijo único
let finalSlug = newPost.slug;
if (existingPosts.some(p => p.slug === finalSlug)) {
  const salt = Date.now().toString().slice(-4);
  finalSlug = `${finalSlug}-${salt}`;
  newPost.slug = finalSlug;
  console.log(`⚠️ Slug ya existía, ajustado a: ${finalSlug}`);
}

const allPosts = [newPost, ...existingPosts];

const newContent = `export const posts = [\n${allPosts.map(serializePost).join(',\n')}\n];\n`;

fs.writeFileSync(postsFile, newContent, 'utf8');

// 7. Actualizar topic-index
fs.writeFileSync(indexFile, JSON.stringify({ index: targetIndex + 1 }, null, 2));

console.log(`✅ Post generado: ${newPost.title}`);
console.log(`📂 Categoría: ${newPost.category}`);
console.log(`🔗 Slug: ${newPost.slug}`);
console.log(`📅 Fecha: ${newPost.date}`);
