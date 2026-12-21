/**
 * Dimensões intrínsecas das imagens do site.
 *
 * Declarar `width`/`height` em cada `<img>` evita o CLS (layout shift) —
 * um dos Core Web Vitals que o Google usa como sinal de qualidade.
 *
 * As dimensões são geradas por `scripts/optimize-images.cjs`; se as imagens
 * forem reprocessadas, atualize esta tabela.
 */
const DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/img/eletrica.jpg": { width: 1920, height: 1280 },
  "/img/fotovoltaica-telhado.jpg": { width: 1024, height: 683 },
  "/img/AVAC.webp": { width: 1496, height: 969 },
  "/img/pintura.webp": { width: 1470, height: 980 },
  "/img/eletrica-quadro.webp": { width: 1600, height: 900 },
  "/img/eletrica-escritorio.webp": { width: 1600, height: 900 },
  "/img/eletrica-industrial.webp": { width: 1600, height: 900 },
  "/img/solar-casa.webp": { width: 1600, height: 900 },
  "/img/solar-teto.webp": { width: 1600, height: 900 },
  "/img/avac-split.webp": { width: 1600, height: 900 },
  "/img/avac-preventiva.webp": { width: 1600, height: 900 },
  "/img/avac-cassete.webp": { width: 1600, height: 900 },
  "/img/pintura-interior.webp": { width: 1600, height: 900 },
  "/img/pintura-fachada.webp": { width: 1600, height: 900 },
  "/img/pintura-escritorio.webp": { width: 1600, height: 900 },
  "/hero-poster.webp": { width: 1920, height: 1080 },
  "/og-image.jpg": { width: 1200, height: 630 },
};

const FALLBACK = { width: 1600, height: 900 };

/**
 * Devolve as dimensões intrínsecas de uma imagem do site.
 * Se a imagem não estiver na tabela, devolve um valor genérico 16:9
 * (as imagens do site são maioritariamente nesse formato).
 */
export function imageDimensions(src: string): {
  width: number;
  height: number;
} {
  return DIMENSIONS[src] ?? FALLBACK;
}
