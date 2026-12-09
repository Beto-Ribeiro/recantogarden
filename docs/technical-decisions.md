# Decisões técnicas, dependências e skills

Data da verificação: 09/12/2026

## 1. Avaliação das bibliotecas mencionadas no metaprompt

Consulta realizada diretamente no registro público do npm (`npm view`) em 09/12/2026:

| Nome solicitado | Resultado no npm | Versão / Licença / Última modificação | Diagnóstico e decisão |
|---|---|---|---|
| `microkit` | Encontrado: `Opiniated microservice toolkit` (`github.com/x-truder/microkit`) | `0.12.2` / MIT / `2022-06-19` | Toolkit de microsserviços sem relação com UI frontend e sem manutenção recente. **Não instalar.** |
| `bencho` | Encontrado: `A command-line benchmarking tool.` | `0.2.0` / MIT / `2026-07-06` | Ferramenta de linha de comando para benchmark. **Não instalar.** |
| `details.so` | `npm error 404 Not Found` | Inexistente no registro npm | Não é um pacote npm instalável (possível referência a um site/repositório de referências visuais). **Não inventar instalação.** |

**Alternativa adotada para microinterações:** componentes próprios enxutos em React + CSS (`ArrowButton`, `PetalBurst`, `Reveal` com `IntersectionObserver`), sem bibliotecas externas pesadas de UI ou animação.

---

## 2. Dependências escolhidas para o MVP

| Pacote | Versão / Licença | Finalidade | Justificativa |
|---|---|---|---|
| `next` | `16.5.1` (MIT) | Framework App Router, SSG, `next/image`, `next/font` | Stack padrão Vercel com otimização nativa de fontes, imagens AVIF/WebP e metadados por rota |
| `react` / `react-dom` | `19.x` (MIT) | Renderização de componentes Server e Client | Compatível com Next 16 |
| `tailwindcss` | `v4` (MIT) | Estilização utilitária baseada em tokens CSS (`@theme`) | Sem runtime JS, suporta variáveis de tema claro/escuro com zero custo |
| `@google/model-viewer` | `4.4.0` (Apache-2.0) | Visualização 3D GLB/GLTF sob demanda | Mais leve e compatível que montar cena Three.js/R3F inteira; carregado por `import()` apenas após clique na página de produto |

### Dependências deliberadamente rejeitadas

- `framer-motion` / `motion`: desnecessária para as 3 microinterações e transições do MVP; CSS puro + `IntersectionObserver` reduzem o bundle inicial.
- `shadcn/ui`, `lucide-react`: evitados para não impor estética padrão e para manter controle total dos ~12 ícones SVG inline (`1.5px`).
- `next-themes`: substituído por script inline síncrono (`ThemeScript.tsx`) no `<head>`, evitando flash de tema e dependência extra.
- `three` / `@react-three/fiber`: substituídos por `@google/model-viewer` em apenas 3 espécies.
- Ferramenta pontual de build de assets (executada via `npx` sem entrar no `package.json` de produção): `@gltf-transform/cli` para compactar modelos GLTF em `.glb` com texturas WebP, e `sharp` (devDependency se não houver binário global) para redimensionar fotos locais.

---

## 3. Avaliação de skills do Antigravity

| Skill | Origem | Utilidade para o MVP | Sobreposição / Risco | Decisão |
|---|---|---|---|---|
| `humanizer-pt-br` | Local (`~/.gemini/config/skills/humanizer-pt-br`) | Alta: remove clichês de IA e ajusta textos para português brasileiro natural | Nenhuma; leitura local apenas | **Usar** na revisão de todos os textos |
| `react-best-practices` | Plugin Vercel (`vercel-plugin`) | Alta: evita waterfalls, reduz JS no cliente e orienta `next/dynamic` | Sem sobreposição; regras objetivas de Next/React | **Usar** como guia de implementação |
| `motion-design` | Local (`~/.gemini/config/skills/motion-design`) | Média/Alta: calibra curvas de easing, durações e hierarquia de movimento | Sem risco; não exige instalar nada | **Usar** como referência de timing |
| `deployments-cicd` | Plugin Vercel (`vercel-plugin`) | Média: orienta preparo de build e deploy na Vercel | Sem risco; não executar deploy não autorizado | **Usar** para validar compatibilidade Vercel |
| `mobbin` (`best-practices`, `search`) | Plugin Mobbin | Baixa neste ambiente devido à limitação de plano pago no MCP | Não se aplica após recusa do servidor | **Documentada a limitação** |
| Novas instalações de skills | — | Desnecessárias; o conjunto atual cobre UX, Next.js, movimento, texto e deploy | Evita inchaço de contexto | **Nenhuma skill extra instalada** |

---

## 4. Decisões de arquitetura e tema

1. **Tema inicial:** o tema claro é o padrão na primeira visita, ignorando `prefers-color-scheme: dark` inicialmente conforme requisito explícito do projeto ("tema claro como padrão e oferecer tema escuro opcional"), mas respeitando e persistindo qualquer alternância manual do usuário em `localStorage` (`rg-theme`).
2. **Dados demonstrativos centralizados:** toda a base de produtos, categorias, projetos e dados confirmados da empresa fica isolada em `data/` com tipagem estrita em `lib/types.ts` e selos visuais claros para conteúdo ilustrativo.
3. **Sem inventar envio de formulário:** `/contato` valida localmente e encaminha o texto formatado para o WhatsApp confirmado `(12) 99149-6060`. Como não há e-mail confirmado no site oficial, `mailto:` não é simulado com endereço fictício.
4. **Roteamento estático (SSG):** todas as páginas (`/`, `/catalogo`, `/catalogo/[slug]`, `/projetos`, `/sobre`, `/contato`) são geradas estaticamente no build para resposta rápida em CDN na Vercel.
5. **Fontes auto-hospedadas via `next/font/local`:** os arquivos variáveis `.woff2` (`latin` e `latin-ext`) de `Vollkorn` e `Figtree` (licença OFL-1.1 via Fontsource) ficam em `app/fonts/`, eliminando requisições externas durante o build (que falhariam sob proxy TLS corporativo) mantendo preload e `display: swap`.
