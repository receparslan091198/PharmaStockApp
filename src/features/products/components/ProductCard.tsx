import { AppText } from "@/src/components/ui/AppText";
import { Product } from "@/src/features/products/types/product";
import React from "react";
import { Pressable, View } from "react-native";

type ProductCardProps = {
  product: Product;
  onPress?: (productId: String,name:String) => void;

};

export function ProductCard({ product,onPress }: ProductCardProps) {
  return (
    <Pressable onPress={() => onPress?.(product.id,product.name)}>
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 12,
          padding: 16,
          borderWidth: 1,
          borderColor: "#e5e7eb",
        }}
      >
        <AppText style={{ fontSize: 16, fontWeight: "700" }}>
          {product.name}
        </AppText>

        <AppText style={{ marginTop: 6, color: "#6b7280" }}>
          {product.category}
        </AppText>

        <AppText style={{ marginTop: 6 }}>
          ₺{product.price}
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

        {product.isDiscounted && (
          <AppText style={{ marginTop: 6, color: "#2563eb", fontWeight: "600" }}>
            Kampanyalı
          </AppText>
        )}

        {product.requiresPrescription && (
          <AppText style={{ marginTop: 6, color: "#7c3aed", fontWeight: "600" }}>
            Reçete Gerekli
          </AppText>
        )}
      </View>
    </Pressable>

  );
}
export default React.memo(ProductCard)