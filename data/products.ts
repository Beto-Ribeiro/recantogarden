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
    model3d: {
      src: "/models/anthurium_botany_01.glb",
      poster: "/posters/anthurium_botany_01.webp",
      alt: "Modelo 3D ilustrativo de folhagem de antúrio",
    },
    featured: true,
    demo: true,
  },
  {
    id: "prod-primavera",
    slug: "primavera-buganvilia",
    name: "Primavera (Buganvília)",
    category: "flores",
    shortDescription:
      "Trepadeira rústica de floração intensa, muito usada em pergolados, muros e vasos grandes ao sol.",
    image: {
      src: "/images/products/primavera.jpg",
      alt: "Ramo florido de primavera em tom magenta sob luz do sol",
      width: 960,
      height: 540,
    },
    gallery: [
      {
        src: "/images/products/primavera.jpg",
        alt: "Ramo florido de primavera em tom magenta sob luz do sol",
        width: 960,
        height: 540,
      },
      {
        src: "/images/products/primavera-detalhe.jpg",
        alt: "Flores de buganvília em ramo externo",
        width: 1200,
        height: 1600,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sol pleno",
      rega: "Moderada após enraizar",
      porte: "Arbustiva ou trepadeira conduzida",
      ambiente: "Área externa ensolarada",
    },
    careInfoNote: "Orientação geral de cultivo · confirmar mudas e cores na loja",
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
    model3d: {
      src: "/models/pachira_aquatica_01.glb",
      poster: "/posters/pachira_aquatica_01.webp",
      alt: "Modelo 3D ilustrativo de Pachira aquatica com tronco trançado",
    },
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
    id: "prod-calathea-orbifolia",
    slug: "calathea-orbifolia",
    name: "Calathea orbifolia",
    category: "plantas-ornamentais",
    shortDescription:
      "Folhas largas arredondadas com listras prateadas, ótima presença visual em cantos protegidos.",
    image: {
      src: "/images/products/calathea-orbifolia.jpg",
      alt: "Render ilustrativo das folhas arredondadas e listradas da Calathea orbifolia",
      width: 800,
      height: 1000,
    },
    gallery: [
      {
        src: "/images/products/calathea-orbifolia.jpg",
        alt: "Render ilustrativo das folhas arredondadas e listradas da Calathea orbifolia",
        width: 800,
        height: 1000,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    careInfo: {
      luz: "Sombra iluminada, sem sol direto",
      rega: "Solo úmido sem encharcar",
      porte: "50 a 80 cm",
      ambiente: "Interno com boa umidade",
    },
    careInfoNote: "Orientação geral de cultivo · confirmar estoque na loja",
    model3d: {
      src: "/models/calathea_orbifolia_01.glb",
      poster: "/posters/calathea_orbifolia_01.webp",
      alt: "Modelo 3D ilustrativo de Calathea orbifolia",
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
    featured: false,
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
    featured: true,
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
    featured: true,
    demo: true,
  },
  {
    id: "prod-vaso-ceramica",
    slug: "vaso-ceramica-esmaltado",
    name: "Vaso de cerâmica trabalhado",
    category: "vasos",
    shortDescription:
      "Peça com acabamento texturizado e prato coordenado, pensada para interiores e aparadores.",
    image: {
      src: "/images/products/vaso-ceramica.jpg",
      alt: "Planta suculenta em vaso claro de cerâmica texturizada sobre banco",
      width: 1024,
      height: 684,
    },
    gallery: [
      {
        src: "/images/products/vaso-ceramica.jpg",
        alt: "Planta suculenta em vaso claro de cerâmica texturizada sobre banco",
        width: 1024,
        height: 684,
      },
    ],
    availabilityLabel: "Consulte disponibilidade",
    featured: false,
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
