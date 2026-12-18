import { CircleFadingPlus } from "lucide-react";
import Topbar from "../components/dashboard/Topbar";
import Button from "../components/Button";
import BudgetModal from "../components/budget/BudgetModal";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useMonth } from "../context/MonthContext";
import {
  createBudget,
  getMonthlyBudgets,
  updateBudget,
  deleteBudget,
  type Budget,
} from "../services/budgetService";
import { getUserTransactions } from "../services/transactionService";
import type { Transaction } from "../types/transctionType";
import BudgetSummary from "../components/budget/BudgetSummary";
import BudgetGrid from "../components/budget/BudgetGrid";

const BudgetPage = () => {
  const { user } = useAuth();
  const { monthKey } = useMonth();

  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);

  useEffect(() => {
    let ignore = false;

    const loadBudgets = async () => {
      if (!user) return;

      try {
        const [budgetData, transactionData] = await Promise.all([
          getMonthlyBudgets(user.uid, monthKey),
          getUserTransactions(user.uid),
        ]);

        if (!ignore) {
          setBudgets(budgetData);
          setTransactions(transactionData);
        }
      } catch (error) {
        console.error("Failed to fetch budgets:", error);
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadBudgets();

    return () => {
      ignore = true;
    };
  }, [user, monthKey]);

  const monthlyTransactions = transactions.filter((transaction) => {
    const transactionDate = transaction.date.toDate();

    const transactionMonthKey = [
      transactionDate.getFullYear(),
      String(transactionDate.getMonth() + 1).padStart(2, "0"),
    ].join("-");

    return transactionMonthKey === monthKey;
  });

  const monthlyIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const allocatedAmount = budgets.reduce(
    (total, budget) => total + budget.limit,
    0,
  );

  const unallocatedAmount = monthlyIncome - allocatedAmount;

  const getCategorySpending = (category: string) => {
    return monthlyTransactions
      .filter(
        (transaction) =>
          transaction.type === "expense" &&
          transaction.category.trim().toLowerCase() ===
            category.trim().toLowerCase(),
      )
      .reduce((total, transaction) => total + transaction.amount, 0);
  };

  const handleCreateBudget = async (budget: {
    category: string;
    limit: number;
  }) => {
    if (!user) return;

    if (selectedBudget) {
      // Update existing budget
      await updateBudget(user.uid, selectedBudget.id, budget.limit);
    } else {
      // Create new budget
      await createBudget(user.uid, budget.category, budget.limit, monthKey);
    }

    // Refresh budget list
    const data = await getMonthlyBudgets(user.uid, monthKey);
    setBudgets(data);
  };

  const handleAdjustBudget = (budgetId: string) => {
    const budgetToAdjust = budgets.find((budget) => budget.id === budgetId);

    if (!budgetToAdjust) return;

    setSelectedBudget(budgetToAdjust);
    setIsModalOpen(true);
  };

  const handleDeleteBudget = async (budgetId: string) => {
    if (!user) return;

    try {
      await deleteBudget(user.uid, budgetId);

      const updatedBudgets = await getMonthlyBudgets(user.uid, monthKey);

      setBudgets(updatedBudgets);
    } catch (error) {
      console.error("Failed to delete budget:", error);
      alert("Unable to delete budget. Please try again.");
    }
  };

  const handleBudgetModalClose = () => {
    setIsModalOpen(false);
    setSelectedBudget(null);
  };

  return (
    <div>
      <Topbar
        title="Budget category planner"
        subtitle={`${budgets.length} spending envelopes created`}
      />
      {/* <p>Budgets loaded: {budgets.length}</p>
<p>Loading: {isLoading ? "Yes" : "No"}</p> */}

      <section className="p-6">
        {isLoading ? (
          <p className="text-text-secondary">Loading budgets...</p>
        ) : budgets.length === 0 ? (
          // Empty state
          <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4 justify-center">
            <div className="bg-surface-low p-3 rounded-full">
              <CircleFadingPlus color="#14532D" />
            </div>

            <div className="flex flex-col items-center">
              <h3 className="font-display text-2xl">
                No budget categories yet
              </h3>
              <p className="text-sm max-w-md text-center text-text-secondary/70">
                Create monthly spending envelopes like Groceries, Housing, or
                Dining to track how much you have left.
              </p>
            </div>

            <Button
              label="Create first budget"
              variant="primary"
              onClick={() => setIsModalOpen(true)}
            />
          </div>
        ) : (
          // Budget state
          <div className="space-y-6">
            <BudgetSummary
              monthlyIncome={monthlyIncome}
              allocatedAmount={allocatedAmount}
              unallocatedAmount={unallocatedAmount}
              onAddBudget={() => {
                setIsModalOpen(true);
                setIsModalOpen(true);
              }}
            />

            <BudgetGrid
              budgets={budgets}
              getCategorySpending={getCategorySpending}
              onAdjust={handleAdjustBudget}
              onDelete={handleDeleteBudget}
            />
          </div>
        )}
      </section>
      <BudgetModal
        key={`${selectedBudget?.id ?? "new"} - ${isModalOpen}`}
        isOpen={isModalOpen}
        onClose={handleBudgetModalClose}
        onSubmit={handleCreateBudget}
        initialBudget={selectedBudget}
      />
    </div>
  );
};

export default BudgetPage;
