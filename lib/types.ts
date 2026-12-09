export type CategorySlug =
  | "flores"
  | "arvores"
  | "plantas-ornamentais"
  | "palmeiras"
  | "arbustos"
  | "vasos"
  | "insumos"
  | "jardinagem";

export interface Category {
  slug: CategorySlug;
  label: string;
  shortLabel: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CareInfo {
  luz: string;
  rega: string;
  porte: string;
  ambiente: string;
}

export interface Model3DAsset {
  src: string;
  poster: string;
  alt: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  shortDescription: string;
  image: ProductImage;
  gallery: ProductImage[];
  availabilityLabel: "Consulte disponibilidade" | "Solicitar orçamento";
  careInfo?: CareInfo;
  careInfoNote?: string;
  model3d?: Model3DAsset;
  featured: boolean;
  demo?: boolean;
}

export type ProjectTag = "residencial" | "varanda" | "vasos" | "area-externa";

export interface Project {
  id: string;
  title: string;
  tag: ProjectTag;
  tagLabel: string;
  locationNote: string;
  summary: string;
  image: ProductImage;
  demo?: boolean;
}

export interface ImageCredit {
  file: string;
  title: string;
  creator: string;
  license: string;
  sourceUrl: string;
  usage: string;
}
