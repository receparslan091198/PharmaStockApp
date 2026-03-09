import { ReactNode } from "react";
import { Text, TextProps } from "react-native";

type AppTextProps = TextProps & {
    children: ReactNode;
};

export function AppText({ children, style, ...rest }: AppTextProps) {
    return (
        <Text style={[{ color: "#111827", fontSize: 16 }, style]} {...rest}>
            {children}
        </Text>
    );
}

