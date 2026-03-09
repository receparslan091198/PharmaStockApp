import { PropsWithChildren } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

//Mobile phones have unsafe area top and bottom like iphone notch or status bar. SafeAreaView keeps content away from these areas.
//props with children  provide that everything is children.
export function ScreenContainer({ children }: PropsWithChildren) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      {children}
    </SafeAreaView>
  );
}