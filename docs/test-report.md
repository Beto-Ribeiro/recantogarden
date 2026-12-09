# Relatório de testes e validação — Recanto Garden MVP

Data da execução: 09/12/2026  
Ambiente: Windows, Node.js `v24.16.0`, Next.js `16.5.1` (`next build` + `next start` em produção local `http://localhost:3000`).

---

## 1. Qualidade de código e build estático

| Verificação | Comando | Resultado | Observação |
|---|---|---|---|
| Lint | `npm run lint` (`eslint .`) | Passou (0 erros, 0 avisos) | Executado após a última edição |
| Tipagem | `npm run typecheck` (`tsc --noEmit`) | Passou (0 erros) | Modo `strict: true` |
| Build de produção | `npm run build` | Passou (`29/29` rotas geradas) | Todas as rotas estáticas (`○ Static` / `● SSG`) |
| Auditoria de dados não confirmados | `Select-String` em `app/`, `components/`, `data/` | Passou | Zero ocorrência de preços (`R$`), `mailto:`, CNPJ ou avaliações inventadas |

---

## 2. Testes funcionais, responsivos e de acessibilidade no navegador

Testes executados com subagente `browser` sobre o servidor `next start` (`http://localhost:3000`) em duas rodadas (1ª rodada identificou 5 ajustes; todos foram corrigidos, reconstruídos e revalidados na 2ª rodada):

- **Breakpoints testados:** `360x780`, `390x844`, `430x932`, `768x1024`, `1024x768`, `1440x900`.
- **Overflow horizontal:** ausente (`false`) em todas as larguras e rotas testadas.
- **Navegação adaptativa:**
  - `BottomNav` flutuante visível apenas abaixo de `1024px`, sem cobrir CTAs, formulários ou links sociais do rodapé.
  - `SiteHeader` compacto e sticky ativo acima de `1024px`.
- **Temas claro e escuro:** alternância funcional com persistência em `localStorage` (`rg-theme`) e leitura clara em ambos os temas (incluindo botão `"Solicitar orçamento"` do CTA inferior após correção).
- **Hero e microinterações:** foto LCP carregada diretamente no HTML; botão de flor (`PetalBurst`) libera pétalas ao clique sem bloquear interação.
- **Catálogo (`/catalogo`):**
  - Grade de 2 colunas no mobile (`360px`–`430px`) e coluna de filtros lateral sticky no desktop.
  - Filtro por categoria e busca sem resultados (`"xyz123"`) exibem apenas 1 ícone de limpeza no campo e 1 botão `"Limpar filtros"` no estado vazio, restaurando os 16 itens ao limpar.
- **Visualização 3D sob demanda (`/catalogo/anturio-vermelho`):**
  - Estado inicial renderiza pôster WebP sem carregar WebGL antecipadamente.
  - Após reotimização dos `.glb` sem compressão Meshopt (`--compress false`), o clique em `"Ver em 3D"` carrega `@google/model-viewer` sem erros no console, permite girar/arrastar e retorna ao pôster ao clicar em `"Fechar 3D"`.
- **Projetos (`/projetos`) e Sobre (`/sobre`):**
  - Chips de filtro em `/projetos` quebram linha sem corte em `360px`; filtros alteram a lista (`Todos: 5`, `Residencial: 1`, `Varanda: 1`, `Vasos: 1`, `Área externa: 2`) mantendo selo `"Exemplo ilustrativo"`.
- **Contato (`/contato`):**
  - Envio vazio aciona validação local acessível (`aria-invalid="true"`, `aria-describedby`) e move o foco para o primeiro campo com erro.
  - Envio válido exibe aviso transparente de que o formulário não possui servidor e gera o link `https://wa.me/5512991496060?text=...` com o texto preenchido.
- **Teclado, console e rede:**
  - Navegação por `Tab` inicia no skip link `"Pular para o conteúdo"` e percorre links, alternador de tema e botões com foco visível.
  - `0` erros no console e `0` respostas HTTP `4xx`/`5xx` nas rotas revalidadas.

---

## 3. Auditoria Lighthouse (perfil mobile)

Executada com `lighthouse` CLI contra o servidor de produção (`next start`, `--form-factor=mobile`):

| Rota | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 94 | 100 | 100 | 100 | 2,8 s | 0 | 150 ms |
| `/catalogo` | 98 | 98 | 100 | 100 | 2,5 s | 0 | 30 ms |
| `/catalogo/anturio-vermelho` | 99 | 100 | 100 | 100 | 2,1 s | 0 | 60 ms |

---

## 4. Limitações conhecidas e observações

- **`prefers-reduced-motion`:** o comportamento estático e o ocultamento da tela de carregamento estão implementados no CSS (`@media (prefers-reduced-motion: reduce)`) e nos hooks (`matchMedia`), porém o ambiente do subagente de navegador não suporta `page.emulateMedia()` para emulação dinâmica.
- **`heading-order` em `/catalogo`:** o Lighthouse apontou salto de `h1` para `h3` nos cards do catálogo (`Accessibility: 98`); a inclusão de um `<h2>` intermediário fica como ajuste simples futuro.
- **LCP mobile da Home:** em rede mobile simulada pelo Lighthouse ficou em `2,8 s` (acima de `2,5 s` devido ao overlay inicial do loader na primeira visita da sessão, embora `Performance` tenha ficado em `94`).
- **Mobbin MCP:** indisponível neste ambiente por exigir plano pago; benchmarking realizado com referências públicas documentadas em [docs/references.md](references.md).
- **Dados e mídias demonstrativas:** catálogo, projetos e fotos ilustrativas aguardam substituição pelos materiais reais da Recanto Garden (ver [README.md](../README.md)).
