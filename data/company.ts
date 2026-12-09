// Fonte principal: https://www.recantogarden.com (acesso em 09/12/2026).
// Validar itens em `pending` diretamente com a empresa antes da publicação comercial definitiva.

export const company = {
  confirmed: {
    name: "Recanto Garden",
    fullTitle: "Recanto Garden - Flores, Plantas, Vasos & Acessórios",
    sinceYear: "2003",
    tagline: "Desde 2003 encantando seu jardim",
    areaSummary: "Espaço com mais de 5.000 m²",
    mission:
      "Levar variedade, qualidade e orientação de cultivo para aproximar o dia a dia das pessoas da natureza.",
    aboutShort:
      "Atuamos desde 2003 no mercado de flores, plantas, vasos e artigos de jardinagem. Nossa loja ocupa mais de 5.000 m² às margens da SP-123, com estacionamento amplo, wi-fi gratuito e equipe pronta para tirar dúvidas de cultivo.",
    hours: "Todos os dias, das 8h30 às 18h",
    phoneDisplay: "(12) 99106-1560",
    phoneHref: "tel:+5512991061560",
    whatsappDisplay: "(12) 99149-6060",
    whatsappDigits: "5512991496060",
    address: {
      street: "Rod. Floriano Rodrigues Pinheiro, 701 - km 9,5",
      landmark: "SP-123 - Estrada para Campos do Jordão",
      cityState: "Tremembé - São Paulo",
      postalCode: "12020-000",
      fullLine:
        "Rod. Floriano Rodrigues Pinheiro, 701 - km 9,5 (SP-123) · Tremembé - SP · CEP 12020-000",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Rod.+Floriano+Rodrigues+Pinheiro+701+km+9.5+SP-123+Tremembe+SP+12020-000",
    },
    deliveryCities: [
      "Taubaté",
      "Tremembé",
      "Pindamonhangaba",
      "Caçapava",
      "Campos do Jordão",
    ],
    services: [
      {
        title: "Montagem de vasos na hora",
        description:
          "Você escolhe a planta e o vaso na loja e nossa equipe faz a montagem na hora, do seu jeito.",
      },
      {
        title: "Arranjos de flores e plantas",
        description:
          "Variedade de arranjos prontos e composições para presentear ou renovar ambientes.",
      },
      {
        title: "Flores sob encomenda para festas",
        description:
          "Encomendas antecipadas para decorar celebrações e eventos com seleção fresca de flores.",
      },
      {
        title: "Entrega regional",
        description:
          "Entregas em Taubaté, Tremembé, Pindamonhangaba, Caçapava, Campos do Jordão e região.",
      },
    ],
    channels: {
      website: "https://www.recantogarden.com",
      instagram: "https://www.instagram.com/recantogarden/",
      instagramHandle: "@recantogarden",
      facebook: "https://www.facebook.com/recantogardencenter",
    },
    highlights: [
      { label: "No mercado desde", value: "2003" },
      { label: "Área da loja", value: "+5.000 m²" },
      { label: "Atendimento", value: "Todos os dias" },
      { label: "Estrutura", value: "Estacionamento e wi-fi" },
    ],
    siteCategoriesReference: [
      "Flores",
      "Orquídeas",
      "Plantas",
      "Frutíferas",
      "Cítricas",
      "Ervas e Temperos",
      "Forração",
      "Suculenta",
      "Bonsai",
      "Grama",
      "Insumos",
      "Vasos",
      "Cerâmica",
      "Fontes",
      "Acessórios",
    ],
  },
  pending: [
    "Confirmar município oficial do endereço (site indica Tremembé, CEP 12020-000 pertence à faixa de Taubaté)",
    "Receber logotipo oficial em vetor (SVG) — usando marca tipográfica provisória",
    "Confirmar portfólio e fotos reais de projetos de paisagismo",
    "Receber fotografias autorais do viveiro, estoque e espécies",
    "Definir e-mail comercial oficial (atualmente sem e-mail público no site)",
    "Confirmar lista definitiva de categorias e política de exibição de preços",
  ],
} as const;
