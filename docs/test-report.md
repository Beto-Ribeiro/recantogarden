# Relatório de testes e validação — Recanto Garden MVP

Data da última atualização: 09/12/2026  
Ambiente: Windows, Node.js `v24.16.0`, Next.js `16.5.1` (`next build` + `next start` em produção local `http://localhost:3000`).

---

## 1. Qualidade de código e build estático (versão redesenhada)

| Verificação | Comando | Resultado | Observação |
|---|---|---|---|
| Lint | `npm run lint` (`eslint .`) | Passou (0 erros, 0 avisos) | Executado após as últimas alterações de UI |
| Tipagem | `npm run typecheck` (`tsc --noEmit`) | Passou (0 erros) | Modo `strict: true` |
| Build de produção | `npm run build` | Passou (`29/29` rotas geradas) | Todas as rotas estáticas (`○ Static` / `● SSG`) |

---

## 2. Testes funcionais e responsivos no navegador (redesign)

Testes executados com subagente `browser` sobre `next start` (`http://localhost:3000`) em duas rodadas (corrigido o overflow horizontal mobile em `FeaturedCarouselSection` e `BrandStorySection`, contraste/posição da flor na Hero e carregamento do mapa em `/contato`):

- **Breakpoints verificados:** `360x780`, `390x844`, `430x932`, `768x1024`, `1024x768`, `1440x900`.
- **Overflow horizontal:** `0px` de overflow em todas as larguras mobile (`360px`, `390px`, `430px`) e desktop após ajuste com `min-w-0` e wrappers escalados.
- **Navegação flutuante:**
  - `SiteHeader` flutuante e arredondado (`rounded-full`) no desktop (`1024px`, `1440px`) e pílula compacta no mobile.
  - `BottomNav` arredondada exclusiva abaixo de `1024px`, sem sobrepor rodapé ou o CTA da Hero (`58,7px` de folga).
- **Hero full-width (`FlowerDisintegrationHero`):**
  - Largura total da viewport, sem botão de WhatsApp e sem botão circular de flor no canto.
  - `<canvas>` de flor em partículas interage ao movimento do cursor e alterna entre 4 espécies (`Orquídea Phalaenopsis`, `Camélia Botânica`, `Hibisco Tropical`, `Dália Dourada`) ao recarregar.
  - CTA principal `Explorar catálogo` com efeito `WhiteContactOrbitButton`.
- **Componentes MicroKit e Bencho na Home:**
  - `Carousel` (Curadoria), `CountUpNumber` (`2003`, `+5.000 m²`, `365 d`), `CardSwap` (História), `ImageAccordion` (5 plantas ornamentais) e `NextDotFillButton` renderizados, interativos e sem overflow em `360px`.
  - Seção dedicada ao 3D navega para `/catalogo?somente3d=1` listando as 3 plantas em vaso único.
- **Catálogo e 3D (`/catalogo/geranio-vaso-barro`, `singonio-vaso-barro`, `haworthia-vaso-ceramica`):**
  - Grade de 2 colunas no mobile, filtro `"Com visão 3D"`, busca e estado vazio sem ícones duplicados.
  - `<model-viewer>` carrega uma única planta em vaso sobre palco estúdio suave com `0` erros no console e fecha retornando ao pôster.
- **Mapa do Google Maps (Home e `/contato`):** `<iframe>` responde HTTP `200` (no ambiente sandbox do subagente, o iframe cross-origin recebeu máscara de redação visual pelo host; tiles visíveis em captura anterior na Home).
- **Console e rede:** `0` erros no console e `0` respostas HTTP `4xx`/`5xx` em todas as rotas verificadas.

---

## 3. Auditoria Lighthouse

- Na versão inicial antes do redesign conceitual, a auditoria Lighthouse mobile obteve: `/` (`Perf 94`, `A11y 100`, `BP 100`, `SEO 100`), `/catalogo` (`Perf 98`, `A11y 98`, `BP 100`, `SEO 100`) e página de produto (`Perf 99`, `A11y 100`, `BP 100`, `SEO 100`).
- Após o redesign completo (Hero em canvas full-width, Bencho, MicroKit e mapa embed), a nova rodada de Lighthouse não foi executada por solicitação do usuário para encerrar e commitar diretamente.
