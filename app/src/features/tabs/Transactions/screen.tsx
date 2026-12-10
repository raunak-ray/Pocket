import Header from "@/components/common/Header";
import { useColor } from "@/hooks/useColor";
import { SPACING } from "@/theme/globals";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBox from "./components/SearchBox";
import { useEffect, useState } from "react";
import { useDb } from "@/db";
import {
  getTransactions,
  type TransactionRows,
} from "@/db/repository/transactions";
import TransactionCard from "./components/TransactionCard";

const DUMMY_DATA: TransactionRows = {
  amount: 12860,
  category: { color: "#E7F6E9", icon: "shopping-basket", name: "Groceries" },
  createdAt: new Date("2026-12-10T12:50:00.000Z"),
  id: 4,
  title: "Grocery run",
  type: "income",
};

export default function TransactionsScreen() {
  const background = useColor("background");

  const [, setSearch] = useState("");

  const db = useDb();

  useEffect(() => {
    getTransactions(db)
      .then((data) => console.log(data[0]))
      .catch((error) => console.error("[transactions] Failed to load:", error));
  }, [db]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: background }]}>
      <Header title="Transactions" />
      <SearchBox onSearch={setSearch} />

      <TransactionCard transaction={DUMMY_DATA} />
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
