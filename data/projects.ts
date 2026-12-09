import type { Project } from "@/lib/types";

// Exemplos ilustrativos de ambientação e paisagismo.
// A home oficial atual da Recanto Garden não publica portfólio de projetos executados;
// substituir por fotos reais autorizadas pela empresa antes do lançamento comercial.
export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Caminho em pedras e gramado",
    tag: "area-externa",
    tagLabel: "Área externa",
    locationNote: "Exemplo ilustrativo",
    summary:
      "Traçado com pedras naturais integrando gramado aberto, maciços laterais e ponto focal central.",
    image: {
      src: "/images/projects/caminho-pedras.jpg",
      alt: "Caminho de pedras sobre gramado cercado por arbustos verdes",
      width: 1400,
      height: 1867,
    },
    demo: true,
  },
  {
    id: "proj-2",
    title: "Varanda voltada para a mata",
    tag: "varanda",
    tagLabel: "Varanda",
    locationNote: "Exemplo ilustrativo",
    summary:
      "Jardineira suspensa no guarda-corpo com samambaias de meia-sombra em clima serrano.",
    image: {
      src: "/images/projects/varanda-samambaia.jpg",
      alt: "Floreira presa ao guarda-corpo da varanda com samambaias e montanhas ao fundo",
      width: 1400,
      height: 933,
    },
    demo: true,
  },
  {
    id: "proj-3",
    title: "Topiaria e contorno de acesso",
    tag: "area-externa",
    tagLabel: "Área externa",
    locationNote: "Exemplo ilustrativo",
    summary:
      "Arbustos podados em níveis combinados com bordadura baixa ao longo de piso em pedra.",
    image: {
      src: "/images/projects/topiaria-jardim.jpg",
      alt: "Arbustos podados em formato arredondado próximos a muro de pedra",
      width: 1400,
      height: 788,
    },
    demo: true,
  },
  {
    id: "proj-4",
    title: "Dupla de vasos de barro floridos",
    tag: "vasos",
    tagLabel: "Vasos",
    locationNote: "Exemplo ilustrativo",
    summary:
      "Montagem com vasos de barro tradicionais e espécies floríferas para terraço ou pátio.",
    image: {
      src: "/images/projects/vasos-terracota.jpg",
      alt: "Dois vasos de barro com flores rosa e vermelhas sobre mesa externa",
      width: 1400,
      height: 1867,
    },
    demo: true,
  },
  {
    id: "proj-5",
    title: "Cerca viva em alameda residencial",
    tag: "residencial",
    tagLabel: "Residencial",
    locationNote: "Exemplo ilustrativo",
    summary:
      "Alinhamento de cercas vivas podadas com palmeiras e vasos floridos na entrada.",
    image: {
      src: "/images/projects/cerca-viva-residencial.jpg",
      alt: "Passarela residencial ladeada por cercas vivas podadas e palmeiras",
      width: 1400,
      height: 1867,
    },
    demo: true,
  },
];
