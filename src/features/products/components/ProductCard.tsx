import { AppText } from "@/src/components/ui/AppText";
import { Product } from "@/src/features/products/types/product";
import { View } from "react-native";

type ProductCardProps = {
  product: Product;
};
export function ProductCard({ product }: ProductCardProps) {
  return (
    <View
      style={{
        backgroundColor: "white",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        marginBottom: 12,
      }}
    >
      <AppText style={{ fontSize: 18, fontWeight: "700" }}>
        {product.name}
      </AppText>

      <AppText style={{ marginTop: 6, color: "#6b7280" }}>
        Category: {product.category}
      </AppText>

      <AppText style={{ marginTop: 6 }}>
        Price: ₺{product.price}
      </AppText>

      <AppText
        style={{
          marginTop: 6,
          color: product.stock < 10 ? "#dc2626" : "#16a34a",
          fontWeight: "600",
        }}
      >
        Stock: {product.stock}
      </AppText>
    </View>
  );
}