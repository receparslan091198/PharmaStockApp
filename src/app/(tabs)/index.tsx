import { AppText } from "@/src/components/ui/AppText";
import { ScreenContainer } from "@/src/components/ui/ScreenContainer";
import { ProductCard } from "@/src/features/products/components/ProductCard";
import { productsMock } from "@/src/mocks/products.mock";
import { View } from "react-native";

export default function HomeScreen() {
  return (
    <ScreenContainer>
      <View style={{ flex: 1, padding: 16 }}>

        <AppText style={{ fontSize: 28, fontWeight: "700", marginBottom: 16 }}>
          PharmaStock
        </AppText>

        {productsMock.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

      </View>
    </ScreenContainer>
  )
}