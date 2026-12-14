import { DEMO, catalogoPublico } from "@/lib/datos";
import { LISTA_SECCIONES, VARIABLE_SECCION } from "@/lib/secciones";

export const dynamic = "force-dynamic";

const seguro = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export async function GET() {
  const { negocio, productos } = await catalogoPublico();
  const lineas = [`const NEGOCIO = ${seguro(negocio)};`];
  for (const s of LISTA_SECCIONES) {
    const lista = productos
      .filter((p) => p.seccion === s)
      .map(({ id, nombre, version, precio, categoria, marca, img, destacado, nino }) => ({
        id, nombre, version, precio, categoria, marca, img, destacado, nino,
      }));
    lineas.push(`const ${VARIABLE_SECCION[s]} = ${seguro(lista)};`);
  }
  if (DEMO) lineas.push(AVISO_DEMO);
  return new Response(lineas.join("\n"), {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}

// Barra amarilla fija para que nadie confunda la demo con la tienda real.
const AVISO_DEMO = `document.addEventListener("DOMContentLoaded", function () {
  var b = document.createElement("div");
  b.setAttribute("role", "note");
  b.textContent = "Versión de prueba: es una demo del catálogo, no la tienda real.";
  b.style.cssText = "position:sticky;top:0;z-index:9999;background:#ffd84d;color:#1a1400;font:600 14px/1.35 system-ui,sans-serif;text-align:center;padding:8px 12px";
  document.body.prepend(b);
});`;
