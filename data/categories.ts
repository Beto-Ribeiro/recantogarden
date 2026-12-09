import type { Category } from "@/lib/types";

// Categorias iniciais do MVP alinhadas ao escopo.
// No site oficial atual também constam: Orquídeas, Frutíferas, Cítricas, Ervas e Temperos,
// Forração, Suculenta, Bonsai, Grama, Cerâmica, Fontes e Acessórios — validar agrupamento final com a loja.
export const categories: Category[] = [
  {
    slug: "flores",
    label: "Flores",
    shortLabel: "Flores",
    description: "Espécies floridas para canteiros, vasos e arranjos.",
    image: "/images/products/anturio.jpg",
    imageAlt: "Flores vermelhas de antúrio em detalhe",
  },
  {
    slug: "arvores",
    label: "Árvores",
    shortLabel: "Árvores",
    description: "Mudas arbóreas, ornamentais de porte e frutíferas.",
    image: "/images/products/frutifera-citrica.jpg",
    imageAlt: "Árvore cítrica frutífera cultivada em vaso amplo",
  },
  {
    slug: "plantas-ornamentais",
    label: "Plantas ornamentais",
    shortLabel: "Ornamentais",
    description: "Folhagens marcantes para interiores e varandas protegidas.",
    image: "/images/products/aglaonema.jpg",
    imageAlt: "Folhagem ornamental manchada em vaso branco",
  },
  {
    slug: "palmeiras",
    label: "Palmeiras",
    shortLabel: "Palmeiras",
    description: "Espécies tropicais de meia-sombra ou sol pleno.",
    image: "/images/products/areca.jpg",
    imageAlt: "Folhas verdes arqueadas de palmeira-areca",
  },
  {
    slug: "arbustos",
    label: "Arbustos",
    shortLabel: "Arbustos",
    description: "Opções para cercas vivas, maciços e bordaduras.",
    image: "/images/products/tuia-dourada.jpg",
    imageAlt: "Arbustos cônicos dourados ao longo de um caminho",
  },
  {
    slug: "vasos",
    label: "Vasos",
    shortLabel: "Vasos",
    description: "Barro, cerâmica e cachepôs com montagem na loja.",
    image: "/images/products/vaso-barro.jpg",
    imageAlt: "Vasos de barro empilhados sob luz natural",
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
    description: "Tesouras, pás, luvas e regadores para o dia a dia.",
    image: "/images/products/ferramentas-poda.jpg",
    imageAlt: "Tesouras de poda, pá e luvas sobre mesa de cerâmica",
  },
];

export const categoryMap = new Map(categories.map((c) => [c.slug, c]));
