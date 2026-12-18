import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";

import type { BudgetModalProps } from "../../types/budgetType";

import Button from "../Button";
import { useAuth } from "../../context/AuthContext";

import {
  createCustomCategory,
  getUserCustomCategories,
} from "../../services/categoryService";

import type { CustomCategory } from "../../services/categoryService";
import { expenseCategories } from "../transactions/tranasactionCategories";

const BudgetModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialBudget,
}: BudgetModalProps) => {
  const [category, setCategory] = useState(initialBudget?.category ?? "");
  const [customCategory, setCustomCategory] = useState("");
  const [limit, setLimit] = useState(initialBudget ? String(initialBudget.limit) : "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { user } = useAuth();

  const [customCategories, setCustomCategories] = useState<CustomCategory[]>(
    [],
  );

  // Prefill form when creating or adjusting a budget.
//   useEffect(() => {
//     if (isOpen) {
//       setCategory(initialBudget?.category ?? "");
//       setLimit(initialBudget ? String(initialBudget.limit) : "");
//       setCustomCategory("");
//       setError("");
//     }
//   }, [isOpen, initialBudget]);

  // Fetch user's custom expense categories.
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
    setError("");

    const finalCategory =
      category === "Custom" ? customCategory.trim() : category;

    const budgetLimit = Number(limit);

    // Validation
    if (!finalCategory) {
      setError("Please select or enter a category.");
      return;
    }

    if (!Number.isFinite(budgetLimit) || budgetLimit <= 0) {
      setError("Please enter a valid budget amount.");
      return;
    }

    if (!user) {
      setError("Please log in first.");
      return;
    }

    try {
      setLoading(true);

      // Create a custom category only when requested.
      if (!initialBudget && category === "Custom") {
        await createCustomCategory(
          user.uid,
          finalCategory,
          "expense",
          expenseCategories,
        );

        // Refresh custom categories after creation.
        const updatedCategories = await getUserCustomCategories(
          user.uid,
          "expense",
        );

        setCustomCategories(updatedCategories);

        // // Keep the newly created category selected.
        // setCategory(finalCategory);
        // setCustomCategory("");
      }

      // Save budget through the parent component.
      await onSubmit({
        category: finalCategory,
        limit: budgetLimit,
      });

      // Reset only after successful budget creation.
      setCategory("");
      setCustomCategory("");
      setLimit("");
      setError("");

      onClose();
    } catch (error) {
      console.error("Error creating budget:", error);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;

    setCategory("");
    setCustomCategory("");
    setLimit("");
    setError("");

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 w-full max-w-md"
      >
        <h2 className="text-xl font-semibold text-text-primary">
          {initialBudget ? "Adjust budget" : "Create budget"}
        </h2>

        <p className="text-sm text-text-secondary mt-1">
          {initialBudget
            ? "Update the spending limit for this category."
            : "Set a monthly spending limit for a category."}
        </p>

        {/* Category */}
        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Category</label>

          <select
            value={category}
            disabled={loading || !!initialBudget}
            onChange={(e) => {
              setCategory(e.target.value);
              setError("");
            }}
            className="w-full border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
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

            {!initialBudget && (
              <option value="Custom">
                + Add custom category
              </option>
            )}
          </select>

          {category === "Custom" && !initialBudget && (
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">
                Custom category name
              </label>

              <input
                type="text"
                value={customCategory}
                disabled={loading}
                onChange={(e) => {
                  setCustomCategory(e.target.value);
                  setError("");
                }}
                placeholder="e.g. Pet Care"
                className="w-full border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
              />
            </div>
          )}
        </div>

        {/* Budget limit */}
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
              disabled={loading}
              onChange={(e) => {
                setLimit(e.target.value);
                setError("");
              }}
              placeholder="Enter amount"
              className="w-full border border-border rounded-xl pl-14 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
            />
          </div>
        </div>

        {/* error message */}
        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
            <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />

            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        
        <div className="flex justify-end gap-3 mt-6">
          <Button
            label="Cancel"
            type="button"
            onClick={handleClose}
            variant="outline"
            disabled={loading}
          />

          <Button
            label={
              loading
                ? initialBudget
                  ? "Saving..."
                  : "Creating..."
                : initialBudget
                  ? "Save Changes"
                  : "Create Budget"
            }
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
