import { company } from "@/data/company";

export function waLink(message: string): string {
  const digits = company.confirmed.whatsappDigits;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function waProductMessage(productName: string): string {
  return `Olá! Vi o item "${productName}" no site da Recanto Garden e gostaria de consultar disponibilidade.`;
}
