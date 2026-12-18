import type { ReactNode } from "react";
import type { Budget } from "../services/budgetService";

export type BudgetSummaryProps = {
  monthlyIncome: number;
  allocatedAmount: number;
  unallocatedAmount: number;
  onAddBudget: () => void;
};

export type BudgetCardProps = {
  id: string;
  category: string;
  icon: ReactNode;
  spent: number;
  limit: number;
  onAdjust: (budgetId: string) => void;
  onDelete: (budgetId: string) => void
};

export type BudgetModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (budget: { category: string; limit: number }) => Promise<void>;
  initialBudget?: Budget | null;
};
