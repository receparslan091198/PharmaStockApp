import { AppText } from "@/src/components/ui/AppText";
import { CategorySectionRowProps } from "@/src/features/home/types/home";
import { ProductCard } from "@/src/features/products/components/ProductCard";
import { FlatList, Pressable, View } from "react-native";

export function CategorySectionRow({
  section,
  onPressSeeAll,
}: CategorySectionRowProps) {
  function productName(productId: String, name: String): void {
    throw new Error("Function not implemented.");
  }

  return (
    <View style={{ marginBottom: 24 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <AppText style={{ fontSize: 20, fontWeight: "700" }}>
          {section.title}
        </AppText>

        <Pressable onPress={() => onPressSeeAll?.(section.id)}>
          <AppText style={{ color: "#2563eb", fontWeight: "600" }}>
            Tümünü Gör
          </AppText>
        </Pressable>
      </View>

      <FlatList
        data={section.products}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => `${section.id}-${item.id}`}
        renderItem={({ item }) => (
          <View style={{ width: 220, marginRight: 12 }}>
            <ProductCard
              product={item}
              onPress={() => {
                console.log(item.id, item.name);
              }}
            />
          </View>
        )}
      />
    </View>
  );
}