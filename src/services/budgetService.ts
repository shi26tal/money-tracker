import {
  collection,
  doc,
  getDocs,
  query,
  where,
  runTransaction,
  serverTimestamp,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

import { db } from "../firebase";

export type Budget = {
  id: string;
  category: string;
  limit: number;
  monthKey: string;
  createdAt: unknown;
};

// Create a budget for a specific month.
export const createBudget = async (
  userId: string,
  category: string,
  limit: number,
  monthKey: string,
) => {
  const normalizedCategory = category.trim().toLowerCase();

  if (!normalizedCategory) {
    throw new Error("Please select a category.");
  }

  if (!Number.isFinite(limit) || limit <= 0) {
    throw new Error("Budget limit must be greater than zero.");
  }

  const budgetId = `${monthKey}_${encodeURIComponent(normalizedCategory)}`;

  const budgetRef = doc(db, "users", userId, "budgets", budgetId);

  await runTransaction(db, async (transaction) => {
    const existingBudget = await transaction.get(budgetRef);

    if (existingBudget.exists()) {
      const formattedMonth = new Date(
        Number(monthKey.split("-")[0]),
        Number(monthKey.split("-")[1]) - 1,
      ).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });

      throw new Error(
        `A budget for ${category} already exists for ${formattedMonth}. You can adjust the existing budget instead.`,
      );
    }

    transaction.set(budgetRef, {
      category: category.trim(),
      limit,
      monthKey,
      createdAt: serverTimestamp(),
    });
  });
};

// Fetch budgets for a specific month.
export const getMonthlyBudgets = async (
  userId: string,
  monthKey: string,
): Promise<Budget[]> => {
  const budgetsRef = collection(db, "users", userId, "budgets");

  const budgetQuery = query(budgetsRef, where("monthKey", "==", monthKey));

  const snapshot = await getDocs(budgetQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as Budget[];
};


export const updateBudget = async (
  userId: string,
  budgetId: string,
  limit: number,
) => {
  if (!Number.isFinite(limit) || limit <= 0) {
    throw new Error("Budget limit must be greater than zero.");
  }

  const budgetRef = doc(
    db,
    "users",
    userId,
    "budgets",
    budgetId,
  );

  await updateDoc(budgetRef, {
    limit,
    updatedAt: serverTimestamp(),
  });
};

export const deleteBudget = async (
  userId: string,
  budgetId: string,
) => {
  const budgetRef = doc(db, "users", userId, "budgets", budgetId);

  await deleteDoc(budgetRef);
};