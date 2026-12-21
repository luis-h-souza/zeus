export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly tagline: string;
  readonly slogan: string;
  readonly description: string;
  readonly locale: "pt-PT";
  readonly services: readonly string[];
  readonly phone?: string;
  readonly whatsapp?: string;
  readonly email?: string;
  readonly schedule?: string;
  readonly address?: string;
  readonly serviceAreas: readonly string[];
  readonly domain?: string;
}

export const site: SiteConfig = {
  name: "Andreson Zeus — Soluções e Tecnologia",
  shortName: "Andreson Zeus",
  tagline: "Soluções e Tecnologia",
  slogan: "Qualidade, segurança e inovação em um só lugar.",
  description:
    "Instalações elétricas, energia solar fotovoltaica, AVAC e pinturas em geral para imóveis residenciais, comerciais e industriais.",
  locale: "pt-PT",
  services: [
    "Instalações elétricas",
    "Energia solar fotovoltaica",
    "AVAC",
    "Pinturas em geral",
  ],
  phone: "+351 915 567 089",
  whatsapp: "+351 915 567 089",
  email: "andreson.5310@gmail.com",
  schedule: "Atendimento 24 horas",
  // Campos pendentes de confirmação
  address: undefined,
  serviceAreas: [],
  domain: undefined,
};

export function getWhatsAppHref(message: string): string | undefined {
  if (!site.whatsapp) return undefined;
  const digits = site.whatsapp.replace(/\D/g, "");
  if (!digits) return undefined;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
