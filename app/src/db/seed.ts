import { count } from "drizzle-orm";

import type { Db } from "./index";
import { Categories, TransactionLogs, Transactions } from "./schema";

type CategoryType = "income" | "expense";

type CategorySeed = {
  name: string;
  icon: string;
  color: string;
  type: CategoryType;
};

/**
 * Default categories used by the app.
 *
 * `icon` values are kebab-case lucide icon names (e.g. "utensils" -> Utensils).
 * `color` is the soft background used behind the category icon.
 */
export const SEED_CATEGORIES: CategorySeed[] = [
  // Expenses
  {
    name: "Food & Dining",
    icon: "utensils",
    color: "#FFE9E3",
    type: "expense",
  },
  {
    name: "Groceries",
    icon: "shopping-basket",
    color: "#E7F6E9",
    type: "expense",
  },
  {
    name: "Transport",
    icon: "car-front",
    color: "#E6F1FB",
    type: "expense",
  },
  {
    name: "Shopping",
    icon: "shopping-bag",
    color: "#FCE9F3",
    type: "expense",
  },
  {
    name: "Bills & Utilities",
    icon: "receipt-text",
    color: "#FFF4D6",
    type: "expense",
  },
  {
    name: "Rent",
    icon: "house",
    color: "#EAF0E3",
    type: "expense",
  },
  {
    name: "Entertainment",
    icon: "clapperboard",
    color: "#EFE8FB",
    type: "expense",
  },
  {
    name: "Health",
    icon: "heart-pulse",
    color: "#FFE5E5",
    type: "expense",
  },
  {
    name: "Education",
    icon: "graduation-cap",
    color: "#E4F3F5",
    type: "expense",
  },
  {
    name: "Travel",
    icon: "plane",
    color: "#E3F0FA",
    type: "expense",
  },
  {
    name: "Subscriptions",
    icon: "refresh-cw",
    color: "#F0EAFB",
    type: "expense",
  },
  {
    name: "Personal Care",
    icon: "sparkles",
    color: "#FDEBE3",
    type: "expense",
  },
  {
    name: "Investments",
    icon: "trending-up",
    color: "#E5F5E3",
    type: "expense",
  },
  {
    name: "Gifts & Donations",
    icon: "gift",
    color: "#FBE8EF",
    type: "expense",
  },
  {
    name: "Other Expense",
    icon: "badge-question-mark",
    color: "#EDEFF0",
    type: "expense",
  },

  // Income
  {
    name: "Salary",
    icon: "wallet",
    color: "#DFF5EA",
    type: "income",
  },
  {
    name: "Freelance",
    icon: "briefcase-business",
    color: "#E2F0FB",
    type: "income",
  },
  {
    name: "Business",
    icon: "store",
    color: "#FFF1DA",
    type: "income",
  },
  {
    name: "Investment Returns",
    icon: "chart-line",
    color: "#E5F5E3",
    type: "income",
  },
  {
    name: "Gifts Received",
    icon: "gift",
    color: "#FCE7F1",
    type: "income",
  },
  {
    name: "Other Income",
    icon: "badge-question-mark",
    color: "#EDEFF0",
    type: "income",
  },
];

type TransactionSeed = {
  title: string;
  /** Category name from SEED_CATEGORIES. */
  category: string;
  categoryType: CategoryType;
  /** Whole rupees. */
  amount: number;
  /** 0 = today, 1 = yesterday, 2 = two days ago, ... */
  daysAgo: number;
  hour: number;
  minute?: number;
  description?: string;
};

/**
 * Demo transactions spread over the last ~2 months so every UI state
 * (today, yesterday, this week, older groups) has data to render.
 */
export const SEED_TRANSACTIONS: TransactionSeed[] = [
  // Today
  {
    title: "Cafe breakfast",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 260,
    daysAgo: 0,
    hour: 8,
    minute: 45,
    description: "Masala dosa and filter coffee",
  },
  {
    title: "Metro card recharge",
    category: "Transport",
    categoryType: "expense",
    amount: 200,
    daysAgo: 0,
    hour: 9,
    minute: 30,
  },
  {
    title: "Swiggy lunch",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 420,
    daysAgo: 0,
    hour: 13,
    minute: 10,
    description: "Team lunch at office",
  },
  {
    title: "Grocery run",
    category: "Groceries",
    categoryType: "expense",
    amount: 1285,
    daysAgo: 0,
    hour: 18,
    minute: 20,
    description: "BigBasket weekly order",
  },
  {
    title: "Evening snacks",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 180,
    daysAgo: 0,
    hour: 17,
    minute: 5,
  },

  // Yesterday
  {
    title: "Uber ride to office",
    category: "Transport",
    categoryType: "expense",
    amount: 245,
    daysAgo: 1,
    hour: 9,
    minute: 5,
  },
  {
    title: "Electricity bill",
    category: "Bills & Utilities",
    categoryType: "expense",
    amount: 1860,
    daysAgo: 1,
    hour: 11,
    minute: 15,
    description: "BESCOM monthly bill",
  },
  {
    title: "Amazon order",
    category: "Shopping",
    categoryType: "expense",
    amount: 2349,
    daysAgo: 1,
    hour: 15,
    minute: 40,
    description: "Wireless mouse and notebook",
  },
  {
    title: "Dinner with friends",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 1450,
    daysAgo: 1,
    hour: 20,
    minute: 30,
    description: "Catch-up at Truffles",
  },
  {
    title: "Freelance project payment",
    category: "Freelance",
    categoryType: "income",
    amount: 18000,
    daysAgo: 1,
    hour: 16,
    minute: 0,
    description: "Landing page for a client",
  },

  // 2 days ago
  {
    title: "Netflix subscription",
    category: "Subscriptions",
    categoryType: "expense",
    amount: 649,
    daysAgo: 2,
    hour: 10,
    minute: 0,
    description: "Monthly plan",
  },
  {
    title: "Pharmacy",
    category: "Health",
    categoryType: "expense",
    amount: 540,
    daysAgo: 2,
    hour: 12,
    minute: 35,
    description: "Allergy medicines",
  },
  {
    title: "Fuel top-up",
    category: "Transport",
    categoryType: "expense",
    amount: 1200,
    daysAgo: 2,
    hour: 18,
    minute: 10,
  },

  // 3 days ago
  {
    title: "Monthly salary",
    category: "Salary",
    categoryType: "income",
    amount: 85000,
    daysAgo: 3,
    hour: 9,
    minute: 0,
    description: "Salary credited",
  },
  {
    title: "Grocery shopping",
    category: "Groceries",
    categoryType: "expense",
    amount: 2340,
    daysAgo: 3,
    hour: 19,
    minute: 20,
    description: "Local supermarket",
  },
  {
    title: "Mobile recharge",
    category: "Bills & Utilities",
    categoryType: "expense",
    amount: 799,
    daysAgo: 3,
    hour: 11,
    minute: 45,
    description: "Quarterly prepaid plan",
  },

  // 4 days ago
  {
    title: "Gym membership",
    category: "Health",
    categoryType: "expense",
    amount: 2500,
    daysAgo: 4,
    hour: 7,
    minute: 30,
    description: "Monthly membership",
  },
  {
    title: "Book purchase",
    category: "Education",
    categoryType: "expense",
    amount: 899,
    daysAgo: 4,
    hour: 17,
    minute: 0,
    description: "Atomic Habits",
  },

  // 5 days ago
  {
    title: "Zomato dinner",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 680,
    daysAgo: 5,
    hour: 21,
    minute: 15,
  },
  {
    title: "Movie tickets",
    category: "Entertainment",
    categoryType: "expense",
    amount: 760,
    daysAgo: 5,
    hour: 19,
    minute: 0,
    description: "Weekend show",
  },

  // 6 days ago
  {
    title: "Uber to airport",
    category: "Transport",
    categoryType: "expense",
    amount: 680,
    daysAgo: 6,
    hour: 6,
    minute: 15,
  },
  {
    title: "Flight tickets",
    category: "Travel",
    categoryType: "expense",
    amount: 7450,
    daysAgo: 6,
    hour: 8,
    minute: 0,
    description: "Weekend trip to Goa",
  },
  {
    title: "Cafe work session",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 350,
    daysAgo: 6,
    hour: 11,
    minute: 30,
    description: "Latte and croissant",
  },

  // 8 days ago
  {
    title: "Water bill",
    category: "Bills & Utilities",
    categoryType: "expense",
    amount: 640,
    daysAgo: 8,
    hour: 10,
    minute: 20,
  },
  {
    title: "Clothing store",
    category: "Shopping",
    categoryType: "expense",
    amount: 3200,
    daysAgo: 8,
    hour: 16,
    minute: 45,
    description: "Winter collection",
  },

  // 10 days ago
  {
    title: "Dividend payout",
    category: "Investment Returns",
    categoryType: "income",
    amount: 1250,
    daysAgo: 10,
    hour: 9,
    minute: 40,
    description: "Quarterly dividend",
  },
  {
    title: "Dinner date",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 2200,
    daysAgo: 10,
    hour: 20,
    minute: 15,
  },

  // 12 days ago
  {
    title: "House rent",
    category: "Rent",
    categoryType: "expense",
    amount: 25000,
    daysAgo: 12,
    hour: 8,
    minute: 0,
    description: "Monthly rent",
  },
  {
    title: "Internet bill",
    category: "Bills & Utilities",
    categoryType: "expense",
    amount: 999,
    daysAgo: 12,
    hour: 10,
    minute: 30,
    description: "Fiber broadband",
  },

  // 15 days ago
  {
    title: "Weekend brunch",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 1150,
    daysAgo: 15,
    hour: 12,
    minute: 0,
  },
  {
    title: "Salon visit",
    category: "Personal Care",
    categoryType: "expense",
    amount: 850,
    daysAgo: 15,
    hour: 17,
    minute: 30,
    description: "Haircut and beard trim",
  },

  // 18 days ago
  {
    title: "Sneakers",
    category: "Shopping",
    categoryType: "expense",
    amount: 1750,
    daysAgo: 18,
    hour: 18,
    minute: 0,
    description: "Running shoes",
  },
  {
    title: "Freelance logo project",
    category: "Freelance",
    categoryType: "income",
    amount: 9500,
    daysAgo: 18,
    hour: 14,
    minute: 0,
    description: "Brand identity for startup",
  },

  // 21 days ago
  {
    title: "Petrol",
    category: "Transport",
    categoryType: "expense",
    amount: 2500,
    daysAgo: 21,
    hour: 9,
    minute: 10,
  },
  {
    title: "Birthday gift",
    category: "Gifts & Donations",
    categoryType: "expense",
    amount: 1500,
    daysAgo: 21,
    hour: 19,
    minute: 45,
    description: "Gift for Riya",
  },

  // 25 days ago
  {
    title: "Fiction books",
    category: "Education",
    categoryType: "expense",
    amount: 1250,
    daysAgo: 25,
    hour: 13,
    minute: 0,
    description: "Two paperbacks",
  },
  {
    title: "Doctor consultation",
    category: "Health",
    categoryType: "expense",
    amount: 1000,
    daysAgo: 25,
    hour: 10,
    minute: 0,
    description: "Dermatologist visit",
  },
  {
    title: "Spotify subscription",
    category: "Subscriptions",
    categoryType: "expense",
    amount: 119,
    daysAgo: 25,
    hour: 8,
    minute: 30,
    description: "Student plan",
  },

  // 30 days ago
  {
    title: "Monthly salary",
    category: "Salary",
    categoryType: "income",
    amount: 85000,
    daysAgo: 30,
    hour: 9,
    minute: 0,
    description: "Salary credited",
  },
  {
    title: "House rent",
    category: "Rent",
    categoryType: "expense",
    amount: 25000,
    daysAgo: 30,
    hour: 8,
    minute: 15,
    description: "Monthly rent",
  },

  // 35 days ago
  {
    title: "Client consultation",
    category: "Business",
    categoryType: "income",
    amount: 15000,
    daysAgo: 35,
    hour: 15,
    minute: 0,
    description: "Business advisory call",
  },
  {
    title: "Team dinner",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 3200,
    daysAgo: 35,
    hour: 20,
    minute: 0,
    description: "Quarterly team outing",
  },

  // 40 days ago
  {
    title: "Dinner out",
    category: "Food & Dining",
    categoryType: "expense",
    amount: 980,
    daysAgo: 40,
    hour: 20,
    minute: 0,
  },
  {
    title: "Winter jacket",
    category: "Shopping",
    categoryType: "expense",
    amount: 4500,
    daysAgo: 40,
    hour: 15,
    minute: 30,
  },

  // 45 days ago
  {
    title: "Mutual fund SIP",
    category: "Investments",
    categoryType: "expense",
    amount: 5000,
    daysAgo: 45,
    hour: 9,
    minute: 30,
    description: "Monthly SIP auto-debit",
  },
  {
    title: "Water park tickets",
    category: "Entertainment",
    categoryType: "expense",
    amount: 1800,
    daysAgo: 45,
    hour: 12,
    minute: 0,
    description: "Family day out",
  },

  // 50 days ago
  {
    title: "Gift received",
    category: "Gifts Received",
    categoryType: "income",
    amount: 2000,
    daysAgo: 50,
    hour: 18,
    minute: 0,
    description: "Diwali gift from family",
  },
  {
    title: "Travel reimbursement",
    category: "Other Income",
    categoryType: "income",
    amount: 1250,
    daysAgo: 50,
    hour: 11,
    minute: 0,
    description: "Office travel reimbursement",
  },

  // 60 days ago
  {
    title: "Monthly salary",
    category: "Salary",
    categoryType: "income",
    amount: 82000,
    daysAgo: 60,
    hour: 9,
    minute: 0,
    description: "Salary credited",
  },
  {
    title: "House rent",
    category: "Rent",
    categoryType: "expense",
    amount: 24000,
    daysAgo: 60,
    hour: 8,
    minute: 0,
    description: "Monthly rent",
  },
  {
    title: "Cloud storage",
    category: "Subscriptions",
    categoryType: "expense",
    amount: 199,
    daysAgo: 60,
    hour: 10,
    minute: 15,
    description: "Annual Google One plan",
  },
];

const categoryKey = (type: CategoryType, name: string) => `${type}:${name}`;

/**
 * Builds a date relative to now. Future timestamps for "today" are clamped
 * so the demo data never shows a transaction from later today.
 */
function resolveSeedDate(
  seed: TransactionSeed,
  index: number,
  now: number,
): Date {
  const date = new Date(now);
  date.setDate(date.getDate() - seed.daysAgo);
  date.setHours(seed.hour, seed.minute ?? 0, 0, 0);

  const latestAllowed = now - (index + 1) * 60_000;

  return date.getTime() > latestAllowed ? new Date(latestAllowed) : date;
}

export type SeedResult = {
  categories: number;
  transactions: number;
  skippedTransactions: boolean;
};

/**
 * Fills the local database with default categories and demo transactions.
 *
 * Runs after migrations on app start (dev only). It is idempotent:
 * - categories are inserted with `ON CONFLICT DO NOTHING`
 * - transactions are only inserted when the table is empty
 *
 * Pass `{ force: true }` to wipe existing transactions (and their logs)
 * and re-create the full demo set.
 */
export async function seedDatabase(
  db: Db,
  options: { force?: boolean } = {},
): Promise<SeedResult> {
  const { force = false } = options;

  await db
    .insert(Categories)
    .values(SEED_CATEGORIES)
    .onConflictDoNothing();

  const categoryRows = await db
    .select({
      id: Categories.id,
      name: Categories.name,
      type: Categories.type,
    })
    .from(Categories);

  const categoryIds = new Map(
    categoryRows.map((category) => [
      categoryKey(category.type, category.name),
      category.id,
    ]),
  );

  const [{ total: existingTransactions }] = await db
    .select({ total: count() })
    .from(Transactions);

  if (existingTransactions > 0 && !force) {
    console.log(
      `[seed] Skipped transactions (${existingTransactions} already exist). ` +
        "Default categories are in place.",
    );

    return {
      categories: categoryRows.length,
      transactions: existingTransactions,
      skippedTransactions: true,
    };
  }

  if (force && existingTransactions > 0) {
    // Logs first because transactions use ON DELETE RESTRICT.
    await db.delete(TransactionLogs);
    await db.delete(Transactions);
  }

  const now = Date.now();

  const transactionRows = SEED_TRANSACTIONS.map((seed, index) => {
    const id = categoryIds.get(categoryKey(seed.categoryType, seed.category));

    if (!id) {
      throw new Error(
        `[seed] Missing category "${seed.category}" (${seed.categoryType}).`,
      );
    }

    const createdAt = resolveSeedDate(seed, index, now);

    return {
      title: seed.title,
      categoryId: id,
      amount: seed.amount,
      description: seed.description ?? null,
      createdAt,
      updatedAt: createdAt,
    };
  });

  await db.insert(Transactions).values(transactionRows);

  console.log(
    `[seed] Seeded ${categoryRows.length} categories and ` +
      `${transactionRows.length} transactions.`,
  );

  return {
    categories: categoryRows.length,
    transactions: transactionRows.length,
    skippedTransactions: false,
  };
}
