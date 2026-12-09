import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "flores",
    label: "Flores",
    shortLabel: "Flores",
    description: "Orquídeas e espécies floridas em composição autoral.",
    image: "/images/products/orquidea-branca.jpg",
    imageAlt: "Orquídea Phalaenopsis branca em tigela de travertino",
  },
  {
    slug: "arvores",
    label: "Árvores",
    shortLabel: "Árvores",
    description: "Oliveiras esculturais, frutíferas e exemplares adultos.",
    image: "/images/products/oliveira-vaso.jpg",
    imageAlt: "Oliveira escultural em vaso de barro artesanal",
  },
  {
    slug: "plantas-ornamentais",
    label: "Plantas ornamentais",
    shortLabel: "Ornamentais",
    description: "Folhagens arquitetônicas para interiores e varandas.",
    image: "/images/products/ficus-lyrata.jpg",
    imageAlt: "Ficus Lyrata escultural em vaso de calcário claro",
  },
  {
    slug: "palmeiras",
    label: "Palmeiras",
    shortLabel: "Palmeiras",
    description: "Espécies tropicais de porte marcante para luz natural.",
    image: "/images/products/strelitzia-nicolai.jpg",
    imageAlt: "Strelitzia Nicolai em vaso de basalto escuro",
  },
  {
    slug: "arbustos",
    label: "Arbustos",
    shortLabel: "Arbustos",
    description: "Exemplares para cercas vivas, maciços e bordaduras.",
    image: "/images/products/tuia-dourada.jpg",
    imageAlt: "Arbustos cônicos dourados ao longo de um caminho",
  },
  {
    slug: "vasos",
    label: "Vasos",
    shortLabel: "Vasos",
    description: "Barro, travertino e cerâmica com montagem na loja.",
    image: "/images/local/patio-vasos.jpg",
    imageAlt: "Vasos autorais de barro, travertino e cerâmica no pátio",
  },
  {
    slug: "insumos",
    label: "Insumos",
    shortLabel: "Insumos",
    description: "Substratos, pedriscos e coberturas para preparo de solo.",
    image: "/images/products/substrato.jpg",
    imageAlt: "Substrato escuro e ferramentas de preparo",
  },
  {
    slug: "jardinagem",
    label: "Itens de jardinagem",
    shortLabel: "Jardinagem",
    description: "Tesouras, pás, luvas e regadores para o cuidado diário.",
    image: "/images/products/ferramentas-poda.jpg",
    imageAlt: "Tesouras de poda, pá e luvas sobre mesa de cerâmica",
  },
];

export const categoryMap = new Map(categories.map((c) => [c.slug, c]));
