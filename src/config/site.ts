export interface PostalAddress {
  readonly streetAddress?: string;
  readonly addressLocality?: string;
  readonly addressRegion?: string;
  readonly postalCode?: string;
  readonly addressCountry?: string;
}

export interface GeoCoordinates {
  readonly latitude: number;
  readonly longitude: number;
}

export interface OpeningHoursSpecification {
  readonly dayOfWeek: readonly string[];
  readonly opens: string;
  readonly closes: string;
}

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
  /** Origem canónica do site (sem barra final). Usada em canonical, sitemap e JSON-LD. */
  readonly url: string;
  /** Logótipo usado no JSON-LD. Deve ter fundo opaco (ícone quadrado). */
  readonly logo: string;
  /** Data da última alteração de conteúdo (usada no sitemap). Atualizar a cada publicação. */
  readonly lastModified: string;
  readonly address?: PostalAddress;
  readonly geo?: GeoCoordinates;
  readonly openingHours?: readonly OpeningHoursSpecification[];
  readonly serviceAreas: readonly string[];
  readonly nif?: string;
  readonly priceRange?: string;
  readonly sameAs?: readonly string[];
}

/**
 * ============================================================================
 * DADOS A CONFIRMAR COM O CLIENTE (passo 5 — SEO local)
 * ============================================================================
 * Já confirmado:
 *  - Morada: Rua Alto do Pinheiro, N.º 3, 2830-130 Barreiro
 *    (Bairro das Palmeiras, União das Freguesias de Barreiro e Lavradio)
 *  - Distrito de Setúbal, servicing toda a Área Metropolitana de Lisboa (AML)
 *
 * Ainda por confirmar:
 *  - geo  → as coordenadas atuais são o centroide da localidade
 *           (Bairro das Palmeiras) obtidas por geocodificação do código
 *           postal. Substituir pelas coordenadas EXATAS do número 3 —
 *           coordenadas erradas quebram a correspondência com o
 *           Google Business Profile.
 *  - nif  → NIF da empresa
 *  - sameAs → perfis Google Business Profile / Facebook / LinkedIn
 * ============================================================================
 */
export const site: SiteConfig = {
  name: "Andreson Zeus — Soluções em Tecnologia",
  shortName: "Andreson Zeus",
  tagline: "Soluções em Tecnologia",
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
  url: "https://andresonzeus.pt",
  logo: "/logo-icon.png",
  lastModified: "2026-12-21",
  address: {
    streetAddress: "Rua Alto do Pinheiro, N.º 3",
    addressLocality: "Barreiro",
    addressRegion: "Setúbal",
    postalCode: "2830-130",
    addressCountry: "PT",
  },
  // PENDENTE: substituir pelo pin exato do n.º 3 (hoje: centroide da localidade)
  geo: {
    latitude: 38.66298,
    longitude: -9.06421,
  },
  openingHours: [
    {
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  // Área de serviço: concelhos da Área Metropolitana de Lisboa (14).
  serviceAreas: [
    "Amadora",
    "Barreiro",
    "Cascais",
    "Lisboa",
    "Loures",
    "Odivelas",
    "Oeiras",
    "Palmela",
    "Seixal",
    "Setúbal",
    "Sintra",
    "Vila Franca de Xira",
  ],
  // NIF da empresa (dígito de controlo validado)
  nif: "339455772",
  priceRange: "€€",
  // PENDENTE: links para perfis oficiais (Google Business Profile, Facebook, LinkedIn)
  sameAs: undefined,
};

export function getWhatsAppHref(message: string): string | undefined {
  if (!site.whatsapp) return undefined;
  const digits = site.whatsapp.replace(/\D/g, "");
  if (!digits) return undefined;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
