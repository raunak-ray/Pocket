import Header from "@/components/common/Header";
import { useColor } from "@/hooks/useColor";
import { SPACING } from "@/theme/globals";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBox from "./components/SearchBox";
import { useState } from "react";

export default function TransactionsScreen() {
  const background = useColor("background");

  const [search, setSearch] = useState("");

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: background }]}>
      <Header title="Transactions" />
      <SearchBox onSearch={setSearch} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    flex: 1,
    rowGap: SPACING.sm,
  },
});
