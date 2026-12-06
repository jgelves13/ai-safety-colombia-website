import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";

/* Medidas del nombre en el certificado (A4 horizontal), tomadas de los PDF
   originales: centro horizontal, color, tamaño según el largo y tope de ancho. */
const CENTRO_X = 443.6;
const ANCHO_MAX = 460;
const COLOR = rgb(0x13 / 255, 0x20 / 255, 0x1a / 255);

function tamanoInicial(nombre: string): number {
  const n = [...nombre].length;
  if (n <= 15) return 37.995;
  if (n <= 26) return 33;
  return 30;
}

/* Escribe el nombre en una plantilla sin nombre y devuelve el PDF listo. */
export async function estamparNombre(
  plantilla: Uint8Array,
  fuente: Uint8Array,
  nombre: string,
): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(plantilla);
  pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(fuente, { subset: false });
  const pagina = pdf.getPage(0);
  const { y: y0, height } = pagina.getMediaBox();

  let tam = tamanoInicial(nombre);
  let ancho = font.widthOfTextAtSize(nombre, tam);
  if (ancho > ANCHO_MAX) {
    tam = (tam * ANCHO_MAX) / ancho;
    ancho = font.widthOfTextAtSize(nombre, tam);
  }

  /* La línea base va a 275.7 + 0.3·tamaño desde arriba de la página. */
  pagina.drawText(nombre, {
    x: CENTRO_X - ancho / 2,
    y: y0 + height - (275.7 + 0.3 * tam),
    size: tam,
    font,
    color: COLOR,
  });
  return pdf.save();
}
