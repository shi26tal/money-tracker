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

// Create a custom category for a specific user
export const createCustomCategory = async (
  userId: string,
  name: string,
  type: "expense" | "income"
) => {
  const categories = collection(
    db,
    "users",
    userId,
    "customCategories"
  );

  await addDoc(categories, {
    name: name.trim(),
    type,
    createdAt: serverTimestamp(),
  });
};

// Fetch custom categories belonging to a specific user
export const getUserCustomCategories = async (
  userId: string,
  type: "expense" | "income"
): Promise<CustomCategory[]> => {
    // in db - users/userId/customCatgories/categoryId/ name,type
  const categories = collection(db,"users",userId,"customCategories");

  const categoryQuery = query(
    categories,
    where("type", "==", type)
  );

  const snapshot = await getDocs(categoryQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as CustomCategory[];
};
