import type { Product } from "@/lib/types";

// Dados demonstrativos centralizados para o MVP.
// Substituir nomes, descrições, fotos e disponibilidade pelo estoque real da Recanto Garden.
export const products: Product[] = [
  {
    id: "prod-anturio",
    slug: "anturio-vermelho",
    name: "Antúrio vermelho",
    category: "flores",
    shortDescription:
      "Folhagem brilhante com brácteas vermelhas duráveis, ideal para locais bem iluminados sem sol direto forte.",
    image: {
      src: "/images/products/anturio.jpg",
      alt: "Brácteas vermelhas de antúrio com gotas de água",
      width: 1024,
      height: 715,
    },
    gallery: [
      {
        src: "/images/products/anturio.jpg",
        alt: "Brácteas vermelhas de antúrio com gotas de água",
        width: 1024,
        height: 715,
      },
      {
        src: "/images/products/anturio-detalhe.jpg",
        alt: "Detalhe lateral da folha e flor de antúrio",
        width: 1024,
        height: 760,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Meia-sombra ou luz difusa",
      rega: "2 a 3 vezes por semana, mantendo o substrato leve",
      porte: "40 a 70 cm em vaso",
      ambiente: "Interno claro ou varanda protegida",
    },
    careInfoNote: "Orientação geral de cultivo · confirmar porte disponível na loja",
    featured: true,
    demo: true,
  },
  {
    id: "prod-geranio-vaso",
    slug: "geranio-vaso-barro",
    name: "Gerânio em vaso taça de barro",
    category: "flores",
    shortDescription:
      "Composição clássica em vaso taça de barro com pedrisco de acabamento, pronta para entradas e varandas ensolaradas.",
    image: {
      src: "/images/products/geranio-vaso.jpg",
      alt: "Gerânio cultivado em vaso taça de barro sobre fundo claro",
      width: 800,
      height: 1000,
    },
    gallery: [
      {
        src: "/images/products/geranio-vaso.jpg",
        alt: "Gerânio cultivado em vaso taça de barro sobre fundo claro",
        width: 800,
        height: 1000,
      },
      {
        src: "/images/products/primavera-detalhe.jpg",
        alt: "Flores coloridas em vaso de jardim ao sol",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno ou sol da manhã",
      rega: "2 a 3 vezes por semana sem encharcar",
      porte: "45 a 75 cm com vaso",
      ambiente: "Varanda clara, jardim ou terraço",
    },
    careInfoNote: "Orientação geral de cultivo · montagem personalizada disponível na loja",
    model3d: {
      src: "/models/potted_plant_01.glb",
      poster: "/posters/potted_plant_01.webp",
      alt: "Modelo 3D ilustrativo de planta em vaso taça de barro",
    },
    featured: true,
    demo: true,
  },
  {
    id: "prod-pachira",
    slug: "pachira-monguba",
    name: "Pachira (Monguba)",
    category: "arvores",
    shortDescription:
      "Árvore de folhas palmadas muito cultivada com tronco trançado em vasos internos ou no jardim.",
    image: {
      src: "/images/products/pachira.jpg",
      alt: "Pachira cultivada em vaso preto dentro de ambiente claro",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        src: "/images/products/pachira.jpg",
        alt: "Pachira cultivada em vaso preto dentro de ambiente claro",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Luz abundante filtrada ou sol suave",
      rega: "Quando a superfície da terra secar",
      porte: "1,2 a 2,5 m em vaso; maior no solo",
      ambiente: "Sala iluminada ou área externa",
    },
    careInfoNote: "Orientação geral de cultivo · confirmar altura das mudas",
    featured: true,
    demo: true,
  },
  {
    id: "prod-frutifera-citrica",
    slug: "frutifera-citrica-vaso",
    name: "Frutífera cítrica em vaso",
    category: "arvores",
    shortDescription:
      "Mudas frutíferas adaptadas para quintal ou vasos grandes em varandas com boa incidência de sol.",
    image: {
      src: "/images/products/frutifera-citrica.jpg",
      alt: "Árvore cítrica carregada de frutos amarelos em floreira",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        src: "/images/products/frutifera-citrica.jpg",
        alt: "Árvore cítrica carregada de frutos amarelos em floreira",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno (mínimo 5 horas/dia)",
      rega: "Regular, com drenagem firme no fundo",
      porte: "1,5 a 2,5 m em vaso amplo",
      ambiente: "Quintal ou terraço aberto",
    },
    careInfoNote: "Orientação geral de cultivo · consultar variedades cítricas",
    featured: false,
    demo: true,
  },
  {
    id: "prod-singonio-vaso",
    slug: "singonio-vaso-barro",
    name: "Singônio em vaso bojudo",
    category: "plantas-ornamentais",
    shortDescription:
      "Folhas em formato de seta com nervuras claras em vaso bojudo de barro, ideal para salas e varandas à meia-sombra.",
    image: {
      src: "/images/products/singonio-vaso.jpg",
      alt: "Singônio verde rajado em vaso bojudo de barro",
      width: 800,
      height: 1000,
    },
    gallery: [
      {
        src: "/images/products/singonio-vaso.jpg",
        alt: "Singônio verde rajado em vaso bojudo de barro",
        width: 800,
        height: 1000,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Luz indireta ou meia-sombra",
      rega: "Manter levemente úmido sem encharcar",
      porte: "35 a 65 cm em vaso",
      ambiente: "Interno iluminado ou varanda coberta",
    },
    careInfoNote: "Orientação geral de cultivo · confirmar estoque na loja",
    model3d: {
      src: "/models/potted_plant_02.glb",
      poster: "/posters/potted_plant_02.webp",
      alt: "Modelo 3D ilustrativo de singônio em vaso de barro",
    },
    featured: true,
    demo: true,
  },
  {
    id: "prod-aglaonema",
    slug: "aglaonema-manchada",
    name: "Aglaonema manchada",
    category: "plantas-ornamentais",
    shortDescription:
      "Folhagem resistente e versátil para salas, escritórios e áreas internas com luz indireta.",
    image: {
      src: "/images/products/aglaonema.jpg",
      alt: "Folhagem ornamental verde e creme em vaso cerâmico branco",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        src: "/images/products/aglaonema.jpg",
        alt: "Folhagem ornamental verde e creme em vaso cerâmico branco",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Luz indireta ou meia-sombra",
      rega: "1 a 2 vezes por semana",
      porte: "35 a 60 cm",
      ambiente: "Interno",
    },
    careInfoNote: "Orientação geral de cultivo",
    featured: true,
    demo: true,
  },
  {
    id: "prod-palmeira-leque",
    slug: "palmeira-leque",
    name: "Palmeira-leque",
    category: "palmeiras",
    shortDescription:
      "Palmeira de folhas abertas em leque que valoriza entradas, varandas cobertas e vasos de destaque.",
    image: {
      src: "/images/products/palmeira-leque.jpg",
      alt: "Folha aberta em leque de palmeira jovem em vaso",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        src: "/images/products/palmeira-leque.jpg",
        alt: "Folha aberta em leque de palmeira jovem em vaso",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Meia-sombra ou sol ameno",
      rega: "2 vezes por semana",
      porte: "1 a 2,5 m em vaso",
      ambiente: "Varanda ou jardim protegido",
    },
    careInfoNote: "Orientação geral de cultivo",
    featured: false,
    demo: true,
  },
  {
    id: "prod-areca",
    slug: "palmeira-areca",
    name: "Palmeira-areca",
    category: "palmeiras",
    shortDescription:
      "Touceira leve e volumosa, muito usada para criar privacidade natural em muros e áreas externas.",
    image: {
      src: "/images/products/areca.jpg",
      alt: "Palmeira-areca de múltiplos caules e folhagem cheia",
      width: 1200,
      height: 1594,
    },
    gallery: [
      {
        src: "/images/products/areca.jpg",
        alt: "Palmeira-areca de múltiplos caules e folhagem cheia",
        width: 1200,
        height: 1594,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno ou meia-sombra clara",
      rega: "Regular, evitando ressecamento prolongado",
      porte: "2 a 5 m no solo",
      ambiente: "Jardim externo ou vaso amplo",
    },
    careInfoNote: "Orientação geral de cultivo",
    featured: false,
    demo: true,
  },
  {
    id: "prod-trombeteira",
    slug: "trombeteira-amarela",
    name: "Trombeteira-amarela",
    category: "arbustos",
    shortDescription:
      "Arbusto vigoroso com flores pendentes amarelas, indicado apenas para jardins externos amplos.",
    image: {
      src: "/images/products/trombeteira.jpg",
      alt: "Arbusto com flores pendentes amarelas em forma de trombeta",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        src: "/images/products/trombeteira.jpg",
        alt: "Arbusto com flores pendentes amarelas em forma de trombeta",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno ou meia-sombra",
      rega: "Frequente no verão",
      porte: "2 a 3,5 m",
      ambiente: "Externo (manter fora do alcance de pets)",
    },
    careInfoNote: "Orientação geral de cultivo · espécie ornamental tóxica se ingerida",
    featured: false,
    demo: true,
  },
  {
    id: "prod-tuia-dourada",
    slug: "tuia-dourada",
    name: "Tuia-dourada",
    category: "arbustos",
    shortDescription:
      "Conífera ornamental de copa cônica e tom verde-amarelado, ótima para entradas e canteiros ao sol.",
    image: {
      src: "/images/products/tuia-dourada.jpg",
      alt: "Tuia cônica de folhagem verde-amarelada em canteiro lateral",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        src: "/images/products/tuia-dourada.jpg",
        alt: "Tuia cônica de folhagem verde-amarelada em canteiro lateral",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno",
      rega: "Moderada, solo bem drenado",
      porte: "1 a 2,5 m",
      ambiente: "Jardim externo ou vaso grande",
    },
    careInfoNote: "Orientação geral de cultivo",
    featured: false,
    demo: true,
  },
  {
    id: "prod-vaso-barro",
    slug: "vaso-de-barro",
    name: "Vaso de barro tradicional",
    category: "vasos",
    shortDescription:
      "Cerâmica porosa que ajuda na aeração das raízes. Disponível em vários tamanhos para montagem na hora.",
    image: {
      src: "/images/products/vaso-barro.jpg",
      alt: "Vasos de barro empilhados sob iluminação lateral",
      width: 681,
      height: 1024,
    },
    gallery: [
      {
        src: "/images/products/vaso-barro.jpg",
        alt: "Vasos de barro empilhados sob iluminação lateral",
        width: 681,
        height: 1024,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    featured: false,
    demo: true,
  },
  {
    id: "prod-haworthia-vaso",
    slug: "haworthia-vaso-ceramica",
    name: "Haworthia em vaso cerâmico",
    category: "vasos",
    shortDescription:
      "Suculenta rajada compacta já montada em vaso claro com pedriscos naturais para mesas, estantes e aparadores.",
    image: {
      src: "/images/products/haworthia-vaso.jpg",
      alt: "Suculenta Haworthia em vaso de cerâmica branco com pedriscos",
      width: 800,
      height: 1000,
    },
    gallery: [
      {
        src: "/images/products/haworthia-vaso.jpg",
        alt: "Suculenta Haworthia em vaso de cerâmica branco com pedriscos",
        width: 800,
        height: 1000,
      },
      {
        src: "/images/products/vaso-ceramica.jpg",
        alt: "Planta suculenta em vaso claro de cerâmica texturizada sobre banco",
        width: 1024,
        height: 684,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Claridade abundante ou sol suave",
      rega: "Espaçada, somente com solo seco",
      porte: "15 a 25 cm com vaso",
      ambiente: "Interno bem iluminado",
    },
    careInfoNote: "Orientação geral de cultivo · montagem pronta para presente",
    model3d: {
      src: "/models/potted_plant_04.glb",
      poster: "/posters/potted_plant_04.webp",
      alt: "Modelo 3D ilustrativo de suculenta Haworthia em vaso claro",
    },
    featured: true,
    demo: true,
  },
  {
    id: "prod-substrato",
    slug: "substrato-para-plantio",
    name: "Substrato leve para plantio",
    category: "insumos",
    shortDescription:
      "Mistura aerada com perlita e matéria orgânica para transplantar folhagens e vasos ornamentais.",
    image: {
      src: "/images/products/substrato.jpg",
      alt: "Substrato escuro com perlita branca e pá de jardinagem",
      width: 960,
      height: 640,
    },
    gallery: [
      {
        src: "/images/products/substrato.jpg",
        alt: "Substrato escuro com perlita branca e pá de jardinagem",
        width: 960,
        height: 640,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    featured: false,
    demo: true,
  },
  {
    id: "prod-cobertura-solo",
    slug: "seixos-e-cobertura-de-solo",
    name: "Seixos e cobertura de solo",
    category: "insumos",
    shortDescription:
      "Acabamento mineral e vegetal para conter umidade, evitar ervas daninhas e dar limpeza aos canteiros.",
    image: {
      src: "/images/products/cobertura-solo.jpg",
      alt: "Seixos arredondados e cobertura orgânica ao redor de troncos",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        src: "/images/products/cobertura-solo.jpg",
        alt: "Seixos arredondados e cobertura orgânica ao redor de troncos",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    featured: false,
    demo: true,
  },
  {
    id: "prod-ferramentas-poda",
    slug: "kit-poda-e-plantio",
    name: "Kit de poda e plantio",
    category: "jardinagem",
    shortDescription:
      "Tesouras de poda, pazinha estreita e luvas para manutenção rotineira de vasos e canteiros.",
    image: {
      src: "/images/products/ferramentas-poda.jpg",
      alt: "Duas tesouras de poda, pá de mão e luvas verdes sobre mesa",
      width: 1024,
      height: 683,
    },
    gallery: [
      {
        src: "/images/products/ferramentas-poda.jpg",
        alt: "Duas tesouras de poda, pá de mão e luvas verdes sobre mesa",
        width: 1024,
        height: 683,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    featured: false,
    demo: true,
  },
  {
    id: "prod-regador",
    slug: "regador-metalico-jardim",
    name: "Regador metálico com crivo",
    category: "jardinagem",
    shortDescription:
      "Bico alongado com crivo removível para rega suave em mudas recém-plantadas e floreiras.",
    image: {
      src: "/images/products/regador.jpg",
      alt: "Regador metálico verde pendurado sob árvore em área externa",
      width: 1200,
      height: 901,
    },
    gallery: [
      {
        src: "/images/products/regador.jpg",
        alt: "Regador metálico verde pendurado sob árvore em área externa",
        width: 1200,
        height: 901,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    featured: false,
    demo: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
