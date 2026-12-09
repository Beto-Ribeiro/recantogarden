# Referências e benchmarking de UX/UI

Data da atualização: 09/12/2026

## 1. Registro sobre o plugin Mobbin

Durante a etapa inicial, o servidor MCP `mobbin_mobbin` foi consultado com a ferramenta `search_screens`. Todas as chamadas retornaram a recusa oficial abaixo:

> `Mobbin MCP requires a paid plan. Upgrade at https://mobbin.com/pricing?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp to continue.`

Conforme as diretrizes de uso do Mobbin, não repetimos chamadas bloqueadas. O benchmarking foi complementado por referências públicas voltadas a **catálogos conceituais, ornamentais e microinterações editoriais**, além de componentes verificados do **MicroKit**, **Bencho** e padrões de **Details.so**.

---

## 2. Referências públicas para vitrine ornamental e conceitual

| # | Origem | Padrão observado | Motivo da escolha | Adaptação para a Recanto Garden | Risco de uso excessivo |
|---|---|---|---|---|---|
| 1 | **Flamingo Estate** (`flamingoestate.com`) | Hero editorial de largura total, tipografia serifada orgânica, história contada por cadernos visuais e foco sensorial | Aproxima o site de um jardim vivo e livro botânico em vez de grade fria de supermercado | Hero `100%` full-width com flor em partículas interativas, seções dedicadas à trajetória desde 2003 e retirada de CTA apressado de compra na primeira dobra | Excesso de textos longos pode cansar no mobile; manter frases curtas e foco na imagem |
| 2 | **Conservatory Archives** (`conservatoryarchives.co.uk`) | Vitrine botânica de espécies raras/ornamentais com fichas técnicas diretas, sem pressão comercial | Referência fiel ao pedido de catálogo conceitual/ornamental em vez de e-commerce padrão | Catálogo em 2 colunas mobile com filtro dedicado para visualização 3D e consultas via WhatsApp sem preços fictícios | Falta de orientação prática pode afastar clientes locais; manter luz/rega/porte claros |
| 3 | **Kinfolk / Studio Nicholson** | Ritmo generoso entre blocos, bordas limpas ou pílulas arredondadas, navegação flutuante discreta | Equilibra sofisticação editorial com leitura rápida em telas pequenas | Barra flutuante arredondada tanto no desktop (`SiteHeader`) quanto no mobile (`BottomNav`), mantendo alvos `>= 44px` | Exagerar nos espaços vazios faz o usuário rolar demais no celular |
| 4 | **Details.so** (`details.so`) | Transições suaves entre páginas, barras de progresso de leitura/scroll e micro-revelações coreografadas | Dá continuidade espacial entre rotas sem parecer aplicação corporativa | `PageTransition` via `app/template.tsx` + `@view-transition`, `ScrollProgress` no topo e efeitos sutis vinculados ao scroll | Empilhar transições lentas atrasa cliques rápidos; manter durações entre `350ms` e `500ms` e desligar em `prefers-reduced-motion` |
| 5 | **MicroKit** (`microkit.co`) | Botões em pílula com órbita de seta (`WhiteContactOrbitButton`), preenchimento por ponto (`NextDotFillButton`) e contadores (`CountUpNumber`) | Microinterações táteis precisas que substituem botões genéricos mantendo acessibilidade | Aplicado nos CTAs principais e nos marcos históricos (`2003`, `5.000 m²`, `365 dias`) com tokens da paleta Recanto Garden | Usar órbita ou expansões em todo botão secundário gera ruído; reservar para CTAs principais |
| 6 | **Bencho** (`bencho.dev`) | Física de mola real (`Carousel` em anel infinito, `CardSwap` em pilha e `ImageAccordion` em tiras) com código enxuto em React | Cria exploração tátil de fotografias ornamentais sem bibliotecas pesadas | Usado na curadoria da Home (carrossel em anel, pilha de fotos da história e acordeão de plantas ornamentais perto do fim da página) | Larguras fixas podem gerar overflow em `360px`; adaptar escala/toque mantendo a matemática original |
| 7 | **`<model-viewer>` em vaso único** (`modelviewer.dev`) | Um único espécime enquadrado sobre palco limpo, com rotação automática suave e sombra de contato | Mostra a planta pronta no vaso de forma compreensível, diferente de múltiplas variações espalhadas | Troca para modelos `potted_plant_01/02/04` (planta única em vaso) sobre fundo estúdio botânico em degradê suave | Carregar WebGL antes do clique prejudica o LCP; manter ativação sob demanda |
