# Recanto Garden — MVP Frontend

Proposta demonstrativa de vitrine institucional e catálogo digital para a **Recanto Garden**, desenvolvida em **Next.js (App Router)**, **TypeScript** e **Tailwind CSS v4**, com abordagem **mobile-first**, temas claro e escuro, microinterações leves e visualização 3D sob demanda.

> **Importante:** este repositório contém dados reais da empresa confirmados no site oficial (`recantogarden.com`) combinados com **itens, fotos e projetos ilustrativos** sob licença CC0, devidamente sinalizados para validação comercial antes da publicação definitiva.

---

## Como instalar e rodar

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run lint` | Executa a verificação ESLint |
| `npm run typecheck` | Executa `tsc --noEmit` no modo estrito |
| `npm run build` | Gera o build estático de produção |
| `npm run start` | Sobe o servidor de produção local após o build |

---

## Deploy na Vercel

1. Conecte este repositório no painel da [Vercel](https://vercel.com).
2. Framework Preset: **Next.js** (detecção automática).
3. Nenhuma variável de ambiente é obrigatória para o funcionamento do MVP.
4. Quando houver domínio definitivo, defina a variável opcional:

```env
NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br
```

Isso atualiza `metadataBase`, canonical URLs, `sitemap.xml` e `robots.txt`.

---

## Como atualizar dados, imagens e modelos 3D

Todos os conteúdos estão centralizados e tipados em `data/` e `lib/types.ts`:

- `data/company.ts`: dados institucionais confirmados e lista `pending` com itens para validação.
- `data/categories.ts`: categorias do catálogo.
- `data/products.ts`: itens do catálogo, orientações gerais de cultivo e caminhos dos modelos 3D.
- `data/projects.ts`: referências ilustrativas da galeria de projetos.
- `data/credits.ts`: créditos e licenças das mídias demonstrativas.

### Pipeline de imagens

Coloque os originais na pasta temporária `scripts/.tmp/raw/` (ignorada pelo git) e ajuste os caminhos em `scripts/prepare-images.mjs` para otimizar e redimensionar via `sharp`:

```bash
node scripts/prepare-images.mjs
```

### Adição de novos modelos 3D

A visualização 3D usa `@google/model-viewer` carregado dinamicamente apenas após o clique do usuário em **Ver em 3D** na página do produto (`/catalogo/[slug]`).

Para compactar um novo arquivo `.gltf` / `.glb` com texturas WebP:

```bash
npx @gltf-transform/cli optimize entrada.gltf public/models/novo-modelo.glb --texture-compress webp --texture-size 1024
```

Gere também uma imagem de pôster leve em `public/posters/` e associe no campo `model3d` do item em `data/products.ts`.

---

## Pendências de validação com a empresa

1. Confirmar o município oficial no endereço (`recantogarden.com` informa Tremembé, enquanto o CEP `12020-000` pertence à faixa de Taubaté).
2. Fornecer logotipo oficial em vetor (SVG) — o MVP usa marca tipográfica provisória.
3. Confirmar portfólio real de paisagismo e autorizar fotos próprias dos projetos (e eventual antes e depois).
4. Fornecer fotos reais da loja na SP-123, das espécies e dos vasos.
5. Definir e-mail comercial oficial, caso queiram receber mensagens fora do WhatsApp.
6. Validar lista final de categorias (o site oficial também lista Orquídeas, Frutíferas, Cítricas, Ervas e Temperos, Forração, Suculentas, Bonsai, Grama, Fontes e Atacadista) e política de preços.

---

## Limitações conhecidas do MVP

- **100% frontend:** sem banco de dados, autenticação, carrinho, checkout ou painel administrativo.
- **Formulário de contato:** realiza validação local e monta a mensagem pronta para continuar pelo WhatsApp oficial `(12) 99149-6060`.
- **Visualização 3D:** demonstrativa em três composições em vaso único (`geranio-vaso-barro`, `singonio-vaso-barro` e `haworthia-vaso-ceramica`), com representação ilustrativa e sem modo AR.
- **Mapa:** embed público do Google Maps carregado via `<iframe>` na página inicial e em `/contato`.

---

## Documentação adicional

- [docs/brand-discovery.md](docs/brand-discovery.md) — pesquisa da marca e direção visual.
- [docs/references.md](docs/references.md) — benchmarking e registro sobre Mobbin.
- [docs/technical-decisions.md](docs/technical-decisions.md) — avaliação de bibliotecas, skills e arquitetura.
- [docs/image-credits.md](docs/image-credits.md) — licenças CC0 de fotos e modelos 3D.
- [docs/test-report.md](docs/test-report.md) — relatório de verificações, acessibilidade e Lighthouse.
