import { Product } from "./product";

export type ProductCategorySection = {
  id: string;
  title: string;
  products: Product[];
};