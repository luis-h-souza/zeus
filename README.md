# Andreson Zeus — Soluções e Tecnologia

Site institucional multilíngue (PT-PT, EN, ES, FR) construído com Astro, TypeScript (`strict`) e Tailwind CSS. Saída 100% estática.

## Requisitos

- Node.js `>=22.23.4`
- npm

## Instalação

```sh
npm install
```

## Desenvolvimento

```sh
npm run dev
```

O servidor local fica disponível em `http://localhost:4321`.

## Build estático

```sh
npm run build
```

Os ficheiros estáticos de produção são gerados na pasta `dist/`.

## Pré-visualização do build

```sh
npm run preview
```

---

## SEO

### Ficheiros de configuração

| Ficheiro | O que controla |
| --- | --- |
| `src/config/site.ts` | URL canónica, morada, coordenadas, áreas de serviço, NIF, horário, logótipo |
| `astro.config.mjs` | `site` (deve coincidir com `site.url`) |
| `src/lib/seo.ts` | canonical, hreflang, URLs absolutas |
| `src/lib/schema.ts` | JSON-LD (`LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`, `WebSite`, `WebPage`) |
| `src/lib/routes.ts` | lista de rotas partilhada entre páginas e sitemap |
| `src/lib/images.ts` | dimensões intrínsecas de cada imagem (evita CLS) |
| `src/pages/sitemap.xml.ts` | sitemap gerado no build, com `xhtml:link` de alternates por idioma |

### Antes de publicar — dados pendentes

**Já confirmado:** sede em **Barreiro**, distrito de **Setúbal**, a servir toda a **Área Metropolitana de Lisboa** (12 concelhos em `serviceAreas`).

`src/config/site.ts` tem ainda campos marcados como **PENDENTE**:

- `address.streetAddress` — rua e número do escritório
- `address.postalCode` — código postal
- `geo` — coordenadas **exatas** do escritório (hoje é a coordenada aproximada da cidade de Barreiro; coordenadas erradas quebram a correspondência com o Google Business Profile)
- `nif` — NIF da empresa
- `sameAs` — links para o Google Business Profile e redes sociais

O `openingHours` está definido como 24 horas/dia, alinhado com o "Atendimento 24 horas" do site — confirmar.

### Sitemap e robots

- `dist/sitemap.xml` — 40 URLs (10 rotas × 4 idiomas), com alternates `hreflang` e `x-default`
- `dist/robots.txt` — aponta para o sitemap

> Ao mudar o domínio, atualizar `site.url` em `src/config/site.ts` **e** `site` em `astro.config.mjs`, além do `Sitemap:` em `public/robots.txt`.

### Checklist de publicação

1. Preencher os campos PENDENTE de `src/config/site.ts`
2. Confirmar `lastModified` (data da última alteração de conteúdo)
3. Atualizar `public/robots.txt` se o domínio mudar
4. Submeter o sitemap em Google Search Console e Bing Webmaster Tools
5. Criar e verificar o Google Business Profile com o mesmo nome, morada e telefone (NAP)

---

## Imagens

As imagens otimizadas ficam em `public/img/`. Para reprocessar:

```sh
npm run optimize:images
```

O script (`scripts/optimize-images.cjs`) redimensiona e recomprime as fotos, converte AVIF para WebP, e gera `hero-poster.webp`, `og-image.jpg` e os ícones PNG. **Ao reexecutar, atualizar também `src/lib/images.ts`** com as novas dimensões.

---

## Notas de performance

- O vídeo do hero (`public/video.mp4`, 4 MB) só é requisitado em ecrãs ≥ 768 px, sem `prefers-reduced-motion` e sem "Save-Data". Nos restantes casos fica apenas o poster (57 KB).
- Todas as imagens declaradas têm `width`/`height` para evitar layout shift.
