import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "prod-oliveira",
    slug: "oliveira-vaso-barro",
    name: "Oliveira em vaso de barro",
    category: "arvores",
    shortDescription:
      "Exemplar escultural de copa prateada em terracota artesanal para áreas ensolaradas.",
    image: {
      src: "/images/products/oliveira-vaso.jpg",
      alt: "Oliveira escultural de tronco marcante em vaso de barro artesanal",
      width: 864,
      height: 1152,
    },
    gallery: [
      {
        src: "/images/products/oliveira-vaso.jpg",
        alt: "Oliveira escultural de tronco marcante em vaso de barro artesanal",
        width: 864,
        height: 1152,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno (mínimo 6 horas/dia)",
      rega: "Moderada, solo bem drenado",
      porte: "1,4 a 2,6 m em vaso",
      ambiente: "Pátio aberto, varanda ensolarada ou jardim",
    },
    careInfoNote: "Exemplares selecionados · consulte porte na loja",
    featured: true,
  },
  {
    id: "prod-ficus-lyrata",
    slug: "ficus-lyrata-escultural",
    name: "Ficus Lyrata",
    category: "plantas-ornamentais",
    shortDescription:
      "Folhas amplas em verde profundo montadas em cilindro fosco de calcário.",
    image: {
      src: "/images/products/ficus-lyrata.jpg",
      alt: "Ficus Lyrata alto em vaso cilíndrico claro de pedra natural",
      width: 864,
      height: 1152,
    },
    gallery: [
      {
        src: "/images/products/ficus-lyrata.jpg",
        alt: "Ficus Lyrata alto em vaso cilíndrico claro de pedra natural",
        width: 864,
        height: 1152,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Luz natural abundante sem sol forte direto",
      rega: "Quando a superfície secar",
      porte: "1,5 a 2,4 m em vaso",
      ambiente: "Salas amplas e galerias iluminadas",
    },
    careInfoNote: "Montagem sob medida disponível no ateliê",
    featured: true,
  },
  {
    id: "prod-orquidea-branca",
    slug: "orquidea-phalaenopsis-branca",
    name: "Orquídea Phalaenopsis",
    category: "flores",
    shortDescription:
      "Arranjo em cascata sobre musgo vivo e bacia de travertino natural.",
    image: {
      src: "/images/products/orquidea-branca.jpg",
      alt: "Arranjo de orquídeas brancas em bacia esculpida de travertino",
      width: 864,
      height: 1152,
    },
    gallery: [
      {
        src: "/images/products/orquidea-branca.jpg",
        alt: "Arranjo de orquídeas brancas em bacia esculpida de travertino",
        width: 864,
        height: 1152,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Claridade indireta",
      rega: "1 a 2 vezes por semana sem encharcar",
      porte: "55 a 85 cm com bacia",
      ambiente: "Interior iluminado",
    },
    careInfoNote: "Composição autoral montada na hora",
    featured: true,
  },
  {
    id: "prod-strelitzia",
    slug: "strelitzia-nicolai",
    name: "Strelitzia Nicolai",
    category: "palmeiras",
    shortDescription:
      "Porte arquitetônico de leque tropical em vaso escuro de basalto.",
    image: {
      src: "/images/products/strelitzia-nicolai.jpg",
      alt: "Strelitzia Nicolai com folhas em leque em vaso escuro texturizado",
      width: 864,
      height: 1152,
    },
    gallery: [
      {
        src: "/images/products/strelitzia-nicolai.jpg",
        alt: "Strelitzia Nicolai com folhas em leque em vaso escuro texturizado",
        width: 864,
        height: 1152,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno ou meia-sombra muito clara",
      rega: "Regular, substrato leve e drenado",
      porte: "1,6 a 2,8 m em vaso",
      ambiente: "Varandas, pátios e salas amplas",
    },
    careInfoNote: "Orientação de cultivo confirmada pela equipe",
    featured: true,
  },
  {
    id: "prod-monstera",
    slug: "monstera-deliciosa-escultural",
    name: "Monstera Deliciosa",
    category: "plantas-ornamentais",
    shortDescription:
      "Folhagem vazada de presença orgânica em vaso artesanal de grés.",
    image: {
      src: "/images/products/monstera-escultural.jpg",
      alt: "Monstera Deliciosa em vaso artesanal sobre piso de madeira",
      width: 864,
      height: 1152,
    },
    gallery: [
      {
        src: "/images/products/monstera-escultural.jpg",
        alt: "Monstera Deliciosa em vaso artesanal sobre piso de madeira",
        width: 864,
        height: 1152,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Luz indireta filtrada",
      rega: "1 a 2 vezes por semana",
      porte: "90 cm a 1,5 m em vaso",
      ambiente: "Interno claro ou varanda protegida",
    },
    careInfoNote: "Orientação geral de cultivo",
    featured: true,
  },
  {
    id: "prod-anturio",
    slug: "anturio-vermelho",
    name: "Antúrio vermelho",
    category: "flores",
    shortDescription:
      "Folhagem brilhante com brácteas vermelhas duráveis para meia-sombra.",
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
      rega: "2 a 3 vezes por semana, substrato leve",
      porte: "40 a 70 cm em vaso",
      ambiente: "Interno claro ou varanda protegida",
    },
    careInfoNote: "Orientação geral de cultivo",
    featured: true,
  },
  {
    id: "prod-geranio-vaso",
    slug: "geranio-vaso-barro",
    name: "Gerânio em vaso taça de barro",
    category: "flores",
    shortDescription:
      "Composição clássica em vaso taça de barro para varandas ensolaradas.",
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
    careInfoNote: "Montagem personalizada disponível na loja",
    model3d: {
      src: "/models/potted_plant_01.glb",
      poster: "/posters/potted_plant_01.webp",
      alt: "Modelo 3D ilustrativo de planta em vaso taça de barro",
    },
    featured: true,
  },
  {
    id: "prod-pachira",
    slug: "pachira-monguba",
    name: "Pachira (Monguba)",
    category: "arvores",
    shortDescription:
      "Árvore de folhas palmadas e tronco trançado para salas ou jardins.",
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
    careInfoNote: "Orientação geral de cultivo",
    featured: false,
  },
  {
    id: "prod-frutifera-citrica",
    slug: "frutifera-citrica-vaso",
    name: "Frutífera cítrica em vaso",
    category: "arvores",
    shortDescription:
      "Mudas cítricas adaptadas para quintal ou vasos amplos ao sol.",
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
    careInfoNote: "Consultar variedades cítricas disponíveis",
    featured: false,
  },
  {
    id: "prod-singonio-vaso",
    slug: "singonio-vaso-barro",
    name: "Singônio em vaso bojudo",
    category: "plantas-ornamentais",
    shortDescription:
      "Folhagem de nervuras claras em vaso bojudo de barro para meia-sombra.",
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
    careInfoNote: "Orientação geral de cultivo",
    model3d: {
      src: "/models/potted_plant_02.glb",
      poster: "/posters/potted_plant_02.webp",
      alt: "Modelo 3D ilustrativo de singônio em vaso de barro",
    },
    featured: true,
  },
  {
    id: "prod-aglaonema",
    slug: "aglaonema-manchada",
    name: "Aglaonema manchada",
    category: "plantas-ornamentais",
    shortDescription:
      "Folhagem resistente para salas e interiores com luz indireta.",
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
    featured: false,
  },
  {
    id: "prod-palmeira-leque",
    slug: "palmeira-leque",
    name: "Palmeira-leque",
    category: "palmeiras",
    shortDescription:
      "Folhas abertas em leque para entradas, varandas e vasos de destaque.",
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
  },
  {
    id: "prod-areca",
    slug: "palmeira-areca",
    name: "Palmeira-areca",
    category: "palmeiras",
    shortDescription:
      "Touceira leve e volumosa para privacidade natural em áreas externas.",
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
  },
  {
    id: "prod-trombeteira",
    slug: "trombeteira-amarela",
    name: "Trombeteira-amarela",
    category: "arbustos",
    shortDescription:
      "Arbusto vigoroso de flores pendentes indicado para jardins externos.",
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
    careInfoNote: "Espécie ornamental tóxica se ingerida",
    featured: false,
  },
  {
    id: "prod-tuia-dourada",
    slug: "tuia-dourada",
    name: "Tuia-dourada",
    category: "arbustos",
    shortDescription:
      "Conífera de copa cônica e tom dourado para entradas e canteiros.",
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
  },
  {
    id: "prod-vaso-barro",
    slug: "vaso-de-barro",
    name: "Vaso de barro tradicional",
    category: "vasos",
    shortDescription:
      "Cerâmica porosa para aeração das raízes, com montagem na hora.",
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
  },
  {
    id: "prod-haworthia-vaso",
    slug: "haworthia-vaso-ceramica",
    name: "Haworthia em vaso cerâmico",
    category: "vasos",
    shortDescription:
      "Suculenta compacta em vaso cerâmico claro com pedriscos naturais.",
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
    careInfoNote: "Montagem pronta para presente",
    model3d: {
      src: "/models/potted_plant_04.glb",
      poster: "/posters/potted_plant_04.webp",
      alt: "Modelo 3D ilustrativo de suculenta Haworthia em vaso claro",
    },
    featured: true,
  },
  {
    id: "prod-substrato",
    slug: "substrato-para-plantio",
    name: "Substrato leve para plantio",
    category: "insumos",
    shortDescription:
      "Mistura aerada com perlita e matéria orgânica para transplantio.",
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
  },
  {
    id: "prod-cobertura-solo",
    slug: "seixos-e-cobertura-de-solo",
    name: "Seixos e cobertura de solo",
    category: "insumos",
    shortDescription:
      "Acabamento mineral e vegetal para retenção de umidade em canteiros.",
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
  },
  {
    id: "prod-ferramentas-poda",
    slug: "kit-poda-e-plantio",
    name: "Kit de poda e plantio",
    category: "jardinagem",
    shortDescription:
      "Tesouras de poda, pazinha e luvas para cuidado de vasos e jardins.",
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
  },
  {
    id: "prod-regador",
    slug: "regador-metalico-jardim",
    name: "Regador metálico com crivo",
    category: "jardinagem",
    shortDescription:
      "Bico alongado com crivo removível para rega suave em mudas.",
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
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
