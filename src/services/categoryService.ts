import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

export type CustomCategory = {
  id: string;
  name: string;
  type: "expense" | "income";
  createdAt: unknown;
};

// Normalize category names before comparing.
const normalizeCategoryName = (name: string) => {
  return name.trim().toLowerCase();
};

// Create a custom category for a specific user
export const createCustomCategory = async (
  userId: string,
  name: string,
  type: "expense" | "income",
  predefinedCategories: string[],
) => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    throw new Error("Category name cannot be empty");
  }

  const normalizedName = normalizeCategoryName(trimmedName);

  const predefinedExists = predefinedCategories.some(
    (category) => normalizeCategoryName(category) === normalizedName,
  );

  if (predefinedExists) {
    throw new Error("This category already exists. Please choose it from the category list.");
  }

  const categories = collection(db, "users", userId, "customCategories");

  const categoryQuery = query(categories, where("type", "==", type));

  const snapshot = await getDocs(categoryQuery);

  // 3. Check for duplicate custom categories.
  const customExists = snapshot.docs.some((document) => {
    const existingName = document.data().name;

    return normalizeCategoryName(existingName) === normalizedName;
  });

  if (customExists) {
    throw new Error("This category already exists. Please choose it from the category list.");
  }

  await addDoc(categories, {
    name: trimmedName,
    type,
    createdAt: serverTimestamp(),
  });
};

// Fetch custom categories belonging to a specific user
export const getUserCustomCategories = async (
  userId: string,
  type: "expense" | "income",
): Promise<CustomCategory[]> => {
  // in db - users/userId/customCatgories/categoryId/ name,type
  const categories = collection(db, "users", userId, "customCategories");

  const categoryQuery = query(categories, where("type", "==", type));

  const snapshot = await getDocs(categoryQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as CustomCategory[];
};
