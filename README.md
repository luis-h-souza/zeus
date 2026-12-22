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

**Já confirmado:** **Rua Alto do Pinheiro, N.º 3, 2830-130 Barreiro** (distrito de Setúbal), a servir toda a **Área Metropolitana de Lisboa** (12 concelhos em `serviceAreas`). NIF **339455772**. Coordenadas: `38.66247, -9.067648`.

`src/config/site.ts` tem ainda um campo marcado como **PENDENTE**:

- `sameAs` — links para o Google Business Profile e redes sociais

O `openingHours` está definido como 24 horas/dia, alinhado com o "Atendimento 24 horas" do site — confirmar.

### Sitemap e robots

- `dist/sitemap.xml` — 40 URLs (10 rotas × 4 idiomas), com alternates `hreflang` e `x-default`
- `dist/robots.txt` — gerado no build, com o `Sitemap:` a apontar para a mesma origem

### Domínio: a variável `SITE_URL`

`canonical`, `hreflang`, `og:url`, o sitemap e o robots.txt derivam todos de
**uma única fonte**: a variável de ambiente `SITE_URL`.

| Onde | Valor |
| --- | --- |
| `astro.config.mjs` | `site: SITE_URL` e `define.__SITE_URL__` |
| `src/config/site.ts` | `url: __SITE_URL__` |
| `src/pages/robots.txt.ts` | `Sitemap:` montado a partir de `site.url` |

Sem `SITE_URL` definida, usa-se `https://andresonzeus.pt` e o build imprime um aviso.

**Na Vercel** (Project Settings → Environment Variables):

| Momento | `SITE_URL` |
| --- | --- |
| Enquanto o domínio `.pt` não estiver registado | `https://andreson-zeus.vercel.app` |
| Quando `andresonzeus.pt` estiver apontado para a Vercel | `https://andresonzeus.pt` |

Sem isto, o site fica a canonicizar um domínio que não responde — o Google
descarta páginas cuja canónica não resolve.

### Pre-visualizações nunca são indexadas

O `VERCEL_ENV` é detetado no build: em `preview` (deploys de branches
alternativos) **todas** as páginas saem com `noindex, follow` e sem `hreflang`,
para não competirem com a produção. Só os deploys de produção são indexáveis.

### Checklist de publicação

1. Preencher os campos PENDENTE de `src/config/site.ts`
2. Confirmar `lastModified` (data da última alteração de conteúdo)
3. Atualizar `public/robots.txt` se o domínio mudar
4. Submeter o sitemap em Google Search Console e Bing Webmaster Tools
5. Criar e verificar o Google Business Profile com o mesmo nome, morada e telefone (NAP)

---

## Publicação (Cloudflare)

O site é 100% estático e é publicado como **Cloudflare Worker com Static Assets** (sem código no Worker — apenas a pasta `dist/`).

```sh
npm run deploy        # build + wrangler deploy
npm run deploy:dry    # build + valida sem publicar
```

A configuração está em `wrangler.jsonc`:

| Opção | Valor | Porquê |
| --- | --- | --- |
| `assets.directory` | `./dist` | Saída do `npm run build` |
| `assets.not_found_handling` | `404-page` | Serve o `404.html` (com `noindex`) em vez da página genérica |
| `assets.html_handling` | `drop-trailing-slash` | Redireciona `/servicos/` → `/servicos`, alinhando o routing com as URLs canónicas e `hreflang` declarados no site |

> O comando de build **tem de correr antes** do deploy — `assets.directory` aponta para `./dist`, que só existe depois de `npm run build`.

### Verificação após o deploy

- [ ] `https://<dominio>/` responde 200 e o `canonical` aponta para o domínio final
- [ ] `https://<dominio>/servicos` responde 200 (sem redirecionamento)
- [ ] `https://<dominio>/en/servicos` responde 200 e o `hreflang` está correto
- [ ] `https://<dominio>/sitemap.xml` devolve XML com 40 URLs
- [ ] `https://<dominio>/robots.txt` devolve o `Sitemap:` com o domínio final
- [ ] `https://<dominio>/pagina-inexistente` devolve o `404.html` (status 404)
- [ ] `https://<dominio>/video.mp4` e `/img/*` respondem 200

Se o domínio final diferir de `https://andresonzeus.pt`, basta definir a variável
de ambiente `SITE_URL` — não há nenhum URL escrito à mão no código.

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
