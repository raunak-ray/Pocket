import { and, desc, eq, ilike, or } from "drizzle-orm";
import { Categories, Transactions } from "../schema";
import { Db } from "../index";

export type TransactionFilter = {
  type?: "income" | "expense" | "all";
  query?: string;
};

export type TransactionRows = {
  id: number;
  title: string;
  type: "income" | "expense";
  amount: number;
  createdAt: Date;
  category: {
    name: string;
    icon: string | null;
    color: string | null;
  };
};

export async function getTransactions(
  db: Db,
  filters: TransactionFilter = {},
): Promise<TransactionRows[]> {
  const conditions = [];

  if (filters.type && filters.type !== "all") {
    conditions.push(eq(Categories.type, filters.type));
  }

  if (filters.query) {
    conditions.push(
      or(
        ilike(Transactions.title, filters.query),
        ilike(Categories.name, filters.query),
      ),
    );
  }

  const rows = await db
    .select({
      id: Transactions.id,
      title: Transactions.title,
      category: {
        name: Categories.name,
        icon: Categories.icon,
        color: Categories.color,
      },
      type: Categories.type,
      amount: Transactions.amount,
      createdAt: Transactions.createdAt,
    })
    .from(Transactions)
    .innerJoin(Categories, eq(Transactions.categoryId, Categories.id))
    .where(and(...conditions))
    .orderBy(desc(Transactions.createdAt))
    .groupBy(Transactions.createdAt);

  return rows;
}
