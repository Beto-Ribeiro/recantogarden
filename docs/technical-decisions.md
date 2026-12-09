# Decisões técnicas, dependências e skills

Data da atualização: 09/12/2026

## 1. Avaliação das referências e bibliotecas solicitadas

Consulta verificada diretamente nos registros e fontes oficiais em 09/12/2026:

| Nome solicitado | Origem verificada | Licença / Formato | Diagnóstico e decisão |
|---|---|---|---|
| **MicroKit** (`@microkit/white-contact-orbit-button`) | [microkit.co](https://microkit.co) (autor Henrique Barone; registry compatível com `shadcn`: `https://microkit.co/r/white-contact-orbit-button.json`) | Componentes copy-paste em React + Tailwind | O pacote npm `microkit` (`0.12.2`, 2022) é um toolkit de microsserviços sem relação. O **MicroKit UI** real vem do registry em `microkit.co/r/*.json`. **Decisão:** adaptamos `WhiteContactOrbitButton`, `NextDotFillButton` e `CountUpNumber` em `components/microkit/` usando os ícones SVG próprios (sem adicionar `lucide-react` nem `shadcn` inteiro). |
| **Bencho** (`ImageAccordion`, `Carousel`, `CardSwap`) | [bencho.dev](https://bencho.dev) (código-fonte fornecido e verificado com licença MIT) | MIT (`bencho.dev/licence`), React puro + CSS | O pacote npm `bencho` (`0.2.0`) é uma CLI de benchmark sem relação. Os componentes de UI do **Bencho** são copiados diretamente em React puro sem dependências extras. **Decisão:** integrados em `components/bencho/` preservando integralmente os comentários originais do autor e mapeando tokens locais. |
| **Details.so** | [details.so](https://details.so) (404 no npm; catálogo web de microdetalhes de UI e motion) | Plataforma de referência/inspiração | Não é pacote instalável no npm. **Decisão:** aplicamos o padrão de transições de página e revelações ligadas ao scroll via `app/template.tsx`, `@view-transition`, `ScrollProgress` e `Reveal`. |

---

## 2. Dependências instaladas no MVP

| Pacote | Versão / Licença | Finalidade | Justificativa |
|---|---|---|---|
| `next` | `16.5.1` (MIT) | App Router, SSG, `next/image`, `next/font/local` | Stack padrão Vercel com otimização nativa |
| `react` / `react-dom` | `19.3.1` (MIT) | Interface Server e Client | Compatível com Next 16 |
| `tailwindcss` | `v4` (MIT) | Tokens CSS (`@theme`) e responsividade mobile-first | Zero runtime JS |
| `@google/model-viewer` | `4.4.0` (Apache-2.0) | Visualização 3D GLB sob demanda | Carregado por `import()` dinâmico apenas após clique em **Ver em 3D** |

### Dependências deliberadamente rejeitadas

- `lucide-react` / `shadcn/ui`: substituídos por `components/ui/Icon.tsx` (SVG inline `1.5px`) e componentes próprios com tokens da marca.
- `framer-motion` / `three` / `@react-three/fiber`: evitados para manter o bundle mobile leve; o efeito de **Particle Disintegration** da hero usa `<canvas>` 2D nativo com offscreen sampling e `requestAnimationFrame` pausado fora da tela ou em `prefers-reduced-motion`.

---

## 3. Avaliação de skills do Antigravity

| Skill | Origem | Utilidade para o MVP | Decisão |
|---|---|---|---|
| `humanizer-pt-br` | Local (`~/.gemini/config/skills/humanizer-pt-br`) | Remove traços de escrita robótica e padroniza português natural | **Aplicada** em todos os textos |
| `react-best-practices` | Plugin Vercel (`vercel-plugin`) | Orienta `next/dynamic`, remoção de waterfalls e redução de JS no cliente | **Aplicada** |
| `motion-design` | Local (`~/.gemini/config/skills/motion-design`) | Calibra curvas de easing e orçamento de movimento | **Aplicada** |
| `deployments-cicd` | Plugin Vercel (`vercel-plugin`) | Orienta preparo para Vercel | **Aplicada** |
| `mobbin` (`best-practices`, `search`) | Plugin Mobbin | Indisponível sem plano pago no MCP | **Limitação documentada** |

---

## 4. Decisões de arquitetura, tema e 3D

1. **Tema inicial:** claro por padrão na primeira visita, com alternância manual persistida em `localStorage` (`rg-theme`) sem flash inicial (`ThemeScript.tsx`).
2. **Hero full-width com Particle Disintegration:** substitui fotos e botões decorativos por uma composição floral em `<canvas>` (4 espécies diferentes alternadas por visita via `localStorage`) onde apenas a área sob o cursor/toque se desfaz em pétalas.
3. **Modelos 3D em vaso único:** substituídos os conjuntos multi-clones anteriores por `potted_plant_01`, `potted_plant_02` e `potted_plant_04` (Poly Haven CC0), otimizados via `@gltf-transform/cli` com texturas WebP e `--compress false` (sem Meshopt, evitando necessidade de decoder externo) sobre palco estúdio botânico no `Model3D`.
4. **Fontes auto-hospedadas (`next/font/local`):** `Vollkorn` e `Figtree` (`OFL-1.1`) em `app/fonts/*.woff2`, eliminando requisições externas durante o build.
5. **Mapa no fim da página:** `<iframe>` do Google Maps com `loading="lazy"` apontando para o endereço confirmado na SP-123, sem chaves de API no frontend.
