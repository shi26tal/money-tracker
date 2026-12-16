import { useEffect, useState } from "react";
import type { BudgetModalProps } from "../../types/budgetType";
import Button from "../Button";
import { useAuth } from "../../context/AuthContext";
import {
  createCustomCategory,
  getUserCustomCategories,
} from "../../services/categoryService";
import type { CustomCategory } from "../../services/categoryService";
import { expenseCategories } from "../transactions/tranasactionCategories";

const BudgetModal = ({ isOpen, onClose, onSubmit }: BudgetModalProps) => {
  // category: Stores the selected predefined category or Custom.
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [limit, setLimit] = useState("");
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [customCategories, setCustomCategories] = useState<CustomCategory[]>(
    [],
  );

  //   const predefinedCategories = [
  //     "Housing & Utilities",
  //     "Groceries",
  //     "Dining & Coffee",
  //     "Transport & Fuel",
  //     "Shopping & Home",
  //     "Health & Wellness",
  //     "Subscriptions",
  //     "Travel & Weekend",
  //     "Custom",
  //   ];

  useEffect(() => {
    const fetchCategories = async () => {
      if (!user) return;

      try {
        const categories = await getUserCustomCategories(user.uid, "expense");

        setCustomCategories(categories);
      } catch (error) {
        console.error("Error fetching custom categories:", error);
      }
    };

    if (isOpen) {
      fetchCategories();
    }
  }, [isOpen, user]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const finalCategory =
      category === "Custom" ? customCategory.trim() : category;

    //   string ma aauxa teslai number ma lagxa
    const budgetLimit = Number(limit);

    if (!finalCategory) {
      alert("Please select or enter a category.");
      return;
    }

    if (!budgetLimit || budgetLimit <= 0) {
      alert("Please enter a valid budget amount.");
      return;
    }

    if (!user) {
      alert("Please log in first");
      return;
    }

    try {
      setLoading(true);

      if (category === "Custom") {
        await createCustomCategory(user.uid, finalCategory, "expense");
      }

      // Sends budget data to parent (budgetpage)
      onSubmit({
        category: finalCategory,
        limit: budgetLimit,
      });

      setCategory("");
      setCustomCategory("");
      setLimit("");
      onClose();
    } catch (error) {
      console.error("Error creating budget category:", error);
      alert("Something went wrong. Please try again");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 w-full max-w-md"
      >
        <h2 className="text-xl font-semibold text-text-primary">
          Create budget
        </h2>

        <p className="text-sm text-text-secondary mt-1">
          Set a monthly spending limit for a category.
        </p>

        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Select a category</option>

            {expenseCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
            {customCategories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}

            <option value="Custom">+ Add custom category</option>
          </select>
          {category === "Custom" && (
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">
                Custom category name
              </label>

              <input
                type="text"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="e.g. Pet Care"
                className="w-full border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium mb-2">
            Monthly spending limit
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
              NPR
            </span>

            <input
              type="number"
              min="1"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              placeholder="Enter amount"
              className="w-full border border-border rounded-xl pl-14 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <Button
            label="Cancel"
            type="button"
            onClick={onClose}
            variant="outline"
          />

          <Button
            label={loading ? "Creating..." : "Create Budget"}
            type="submit"
            variant="primary"
            disabled={loading}
          />
        </div>
      </form>
    </div>
  );
};

export default BudgetModal;
