import type { Metadata } from "next";

const baseTitle = "Atelier Co. | Modern Clothing Store";
const baseDescription =
  "A polished clothing ecommerce storefront built with Next.js, featuring elevated editorial design and a complete shopping flow.";

export function buildMetadata(
  title?: string,
  description: string = baseDescription,
): Metadata {
  return {
    title: title ? `${title} | Atelier Co.` : baseTitle,
    description,
  };
}
