import Header from "@/components/common/Header";
import { useColor } from "@/hooks/useColor";
import { SPACING } from "@/theme/globals";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const background = useColor("background");

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: background }]}>
      <Header title="Home" showDate />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    flex: 1,
  },
});
