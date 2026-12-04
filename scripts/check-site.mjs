import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
async function walk(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? walk(path.join(folder, entry.name))
        : [path.join(folder, entry.name)],
    ),
  );
  return files.flat();
}
const publishedFiles = await walk(dist);
assert.ok(
  !publishedFiles.some(
    (file) =>
      /\.(?:xlsx|xls|csv|tsv)$/i.test(file) ||
      /lista-precios|base-conocimiento/i.test(path.basename(file)),
  ),
  "No se deben publicar catálogos privados ni bases de conocimiento",
);
const files = publishedFiles.filter((file) => file.endsWith(".html"));
const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
const robots = await readFile(path.join(dist, "robots.txt"), "utf8");
assert.match(robots, /Sitemap: https:\/\/nuvroenginer\.site\/sitemap\.xml/);
assert.ok(!sitemap.includes("/propuesta") && !sitemap.includes("/404"));
const titles = new Set();
let links = 0;
for (const file of files) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(dist, file).replaceAll("\\", "/");
  const route =
    relative === "index.html" ? "/" : `/${relative.replace(/\.html$/, "")}`;
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(
    title && !titles.has(title),
    `Título ausente o duplicado: ${route}`,
  );
  titles.add(title);
  assert.match(
    html,
    new RegExp(
      `<link rel="canonical" href="https://nuvroenginer.site${route}"`,
    ),
  );
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.ok(
    !/(?:₡|CRC)\s*(?:16[ .,&]?900|30[ .,&]?000|65[ .,&]?000|70[ .,&]?000)|desde\s*\$\s*\d/i.test(
      html,
    ),
    `Precios comerciales privados en ${route}`,
  );
  if (
    [
      "/resenas-google-qr-nfc",
      "/tiendas-online-shopify",
      "/videos-publicidad-negocios",
      "/politicas-de-servicio",
    ].includes(route)
  ) {
    assert.ok(
      !html.includes("₡"),
      `La página de servicio debe mantenerse sin tarifas públicas: ${route}`,
    );
    assert.match(html, /politicas-de-servicio/);
  }
  const socialImage = html.match(
    /<meta property="og:image" content="([^"]+)"/,
  )?.[1];
  assert.ok(socialImage, `Falta imagen social: ${route}`);
  const socialPath = new URL(socialImage).pathname;
  assert.ok(socialPath.startsWith("/assets/brand/"));
  assert.ok(
    (await stat(path.join(dist, socialPath.slice(1)))).isFile(),
    `Imagen social ausente: ${route}`,
  );
  if (route === "/") {
    assert.match(html, /id="paquetes"/);
    for (const name of [
      "Presencia Rápida",
      "Campaña que Vende",
      "Web Premium",
      "Sistema a Medida",
    ])
      assert.ok(html.includes(name), `Paquete ausente: ${name}`);
    assert.ok(
      !/nuvro-corporate-cr-v1|nuvro-negocio-cr-tecnologia-v1/.test(html),
      "La portada no debe mostrar las imágenes generadas anteriores",
    );
    for (const anchor of [
      "trabajos",
      "demostraciones",
      "que-necesito",
      "paquetes",
      "proceso",
      "preguntas",
      "contacto",
      "servicios",
      "pedidos-whatsapp",
      "trabajos-marca",
      "trabajos-videos",
      "trabajos-webs",
      "trabajos-menus",
    ])
      assert.ok(
        html.includes(`id="${anchor}"`),
        `Falta la sección enlazada #${anchor} en la portada`,
      );
    assert.match(html, /Misma tienda/, "Falta el caso de kiss by may");
    assert.match(html, /Cliente · kiss by may/, "Falta el rótulo de cliente");
    assert.ok(
      !/PixelCrew|pixel-crew|Big Shoulders/i.test(html),
      "Quedan restos del diseño anterior",
    );
  }
  if (route === "/") {
    assert.match(html, /Ejemplo · marca ficticia/, "Faltan rótulos de ejemplo");
    assert.match(html, /Propuesta de diseño/, "Faltan rótulos de propuesta");
    assert.match(html, /hechas con IA/, "Falta la nota de IA en Trabajos");
  }
  if (route === "/") {
    assert.match(
      html,
      /href="\/casos\/kiss-by-may"/,
      "Falta la tarjeta del caso",
    );
  }
  if (route === "/casos/kiss-by-may") {
    assert.match(html, /Cliente · /, "Falta el rótulo de cliente en el caso");
    assert.ok(
      (html.match(/>antes</g) || []).length === 3,
      "Faltan rótulos antes",
    );
    assert.ok(
      (html.match(/>después</g) || []).length === 3,
      "Faltan rótulos después",
    );
    assert.ok(
      !/<img(?![^>]*\salt=)/.test(html),
      "Imagen sin texto alternativo",
    );
  }
  if (route === "/videos-publicidad-negocios") {
    assert.match(html, /¿La persona es real\?/, "Falta la pregunta sobre IA");
    assert.match(html, /hecha con IA y lo decimos claro/);
  }
  if (route === "/ia-para-negocios")
    assert.match(html, /id="aprende"/, "Falta Aprendé IA en /ia-para-negocios");
  assert.ok(!html.includes("<!--seo:"));
  if (route === "/propuesta") {
    assert.match(html, /noindex, follow/);
    continue;
  }
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `Debe existir un h1: ${route}`,
  );
  assert.match(
    html,
    /<main[^>]*id="contenido"|<main[^>]*class[^>]*id="contenido"/,
  );
  if (route !== "/404") {
    assert.ok(
      sitemap.includes(`https://nuvroenginer.site${route}</loc>`),
      `Falta en sitemap: ${route}`,
    );
    for (const json of html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    )) {
      assert.equal(JSON.parse(json[1])["@context"], "https://schema.org");
    }
    assert.ok(
      html.includes("application/ld+json"),
      `Faltan datos estructurados: ${route}`,
    );
  }
  for (const link of html.matchAll(
    /(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g,
  )) {
    const target = link[1];
    if (target === "/") continue;
    const resolved = path.join(
      dist,
      decodeURIComponent(target).replace(/^\//, ""),
    );
    assert.ok(resolved.startsWith(dist + path.sep));
    let exists = false;
    for (const candidate of [
      resolved,
      `${resolved}.html`,
      path.join(resolved, "index.html"),
    ]) {
      try {
        exists ||= (await stat(candidate)).isFile();
      } catch {}
    }
    assert.ok(exists, `Enlace o recurso roto en ${route}: ${target}`);
    links++;
  }
  assert.ok(
    !html.includes("wa.me/50662001772"),
    `WhatsApp antiguo en ${route}`,
  );
}
console.log(
  `OK: ${files.length} páginas HTML, títulos únicos, canonical, contenido previo a JavaScript, JSON-LD, sitemap y ${links} enlaces/recursos internos.`,
);
