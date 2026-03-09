import { Product } from "@/src/features/products/types/product";

export type ProductCategorySection = {
  id: string;
  title: string;
  products: Product[];
};

export type CategorySectionRowProps = {
  section: ProductCategorySection;
  onPressSeeAll?: (sectionId: string) => void;
  clickedItem?: (clicedItemId: String) => void;
};