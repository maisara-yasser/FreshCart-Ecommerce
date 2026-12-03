import type { Brand } from "@/interfaces/brands/brand.interface";

const brands: Brand[] = [
  {
    id: "northstar",
    name: "Northstar Goods",
    description: "Everyday essentials made with care and built to last.",
  },
  {
    id: "field-notes",
    name: "Field Notes Studio",
    description: "Considered home and stationery pieces for daily rituals.",
  },
  {
    id: "form-and-function",
    name: "Form & Function",
    description: "Useful objects where thoughtful design meets simplicity.",
  },
];

export function getBrands(): Brand[] {
  return brands;
}

