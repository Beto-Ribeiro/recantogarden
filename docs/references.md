# Referências e benchmarking de UX/UI

Data do levantamento: 09/12/2026

## 1. Registro sobre o plugin Mobbin

Durante a execução desta etapa, o servidor MCP `mobbin_mobbin` foi consultado com a ferramenta `search_screens`. Todas as chamadas retornaram a recusa oficial abaixo:

> `Mobbin MCP requires a paid plan. Upgrade at https://mobbin.com/pricing?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp to continue.`

Conforme as diretrizes de uso do Mobbin e do projeto, as tentativas foram interrompidas após a recusa e o trabalho prosseguiu utilizando referências públicas documentadas de varejo botânico, arquitetura e experiências 3D na web, sem simular resultados do Mobbin.

---

## 2. Referências públicas analisadas

| # | Origem | Padrão observado | Motivo da escolha | Adaptação para a Recanto Garden | Risco de uso excessivo |
|---|---|---|---|---|---|
| 1 | **The Sill** (`thesill.com`) | Grade mobile em duas colunas com fotos verticais limpas, nome curto e filtros guiados por ambiente/luz | Referência consolidada de venda de plantas online focada em quem compra pelo celular sem intimidação técnica | Grade `grid-cols-2` no mobile (`4:5`), chips horizontais de categoria e busca instantânea sem preços inventados | Excesso de badges sobre a foto polui a planta; manter apenas marcador discreto de `3D` quando existir |
| 2 | **Bloomscape** (`bloomscape.com`) | Ficha de produto com resumo visual de cuidados (luz, rega, porte) e aviso sobre variação natural | Plantas são itens vivos e o cliente quer saber onde colocar em casa antes de chamar no WhatsApp | Bloco `CareInfo` na página `/catalogo/[slug]` rotulado como "Orientação geral de cultivo" | Prometer precisão botânica absoluta ou esconder o botão de contato abaixo de blocos longos de texto |
| 3 | **Aesop** (`aesop.com`) | Paleta quente terrosa, tipografia editorial de alto contraste e ritmo espaçado entre seções | Aproxima a marca de um repertório artesanal e arquitetônico, evitando visual genérico de loja virtual | Uso de fundo linho (`#F6F1E8`), superfícies em papel creme, serifada `Vollkorn` nos títulos e muito respiro | Baixo contraste em textos secundários ou seções altas demais no mobile |
| 4 | **IKEA / `<model-viewer>` demos** (`modelviewer.dev`) | Visualizador 3D sob demanda com imagem de pôster, controles de órbita e aviso de gesto discreto | Evita carregar megabytes de WebGL no primeiro acesso e mantém o foco em girar/aproximar o item | Botão "Ver em 3D" apenas em 3 espécies selecionadas, carregando `@google/model-viewer` dinamicamente após o clique | Colocar 3D na home ou em todos os cards destrói o LCP e esgota memória em celulares de entrada |
| 5 | **Apps nativos iOS/Android com barra flutuante** | Barra inferior flutuante com até 5 destinos, rótulos curtos e área segura (`env(safe-area-inset-bottom)`) | Facilita a troca entre Início, Catálogo, Projetos, Sobre e Contato com uma mão em telas de 360–430 px | `BottomNav` fixa apenas abaixo de `1024px`, convertida em barra superior compacta no desktop | Barra muito alta ou sem `padding-bottom` no conteúdo principal pode tampar botões e campos de formulário |
| 6 | **Padrões de microinteração editorial (seta líquida / reveal orgânico)** | Botão com seta que desliza e preenchimento horizontal suave; imagens de portfólio com máscara orgânica discreta | Dá assinatura tátil ao projeto sem depender de animações pesadas ou bibliotecas pesadas no cliente | `ArrowButton` com transição via `transform` + `Reveal` com `IntersectionObserver` respeitando `prefers-reduced-motion` | Empilhar múltiplos efeitos concorrentes na mesma dobra gera fadiga visual e queda de FPS |
