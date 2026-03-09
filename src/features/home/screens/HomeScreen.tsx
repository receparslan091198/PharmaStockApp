import { ScreenContainer } from "@/src/components/ui/ScreenContainer";
import { CategorySectionRow } from "@/src/features/home/components/CategorySectionRow";
import { homeSectionsMock } from "@/src/mocks/home-sections.mock";
import { FlatList } from "react-native";

export function HomeScreen() {
  return (
    <ScreenContainer>
      <FlatList
        data={homeSectionsMock}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CategorySectionRow
            section={item}
            onPressSeeAll={(sectionId) => {
              console.log("See all:", sectionId);
            }}
          />
        )}
      />
    </ScreenContainer>
  );
}