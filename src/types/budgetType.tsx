import type { ReactNode } from "react";

export type BudgetSummaryProps = {
  monthlyIncome: number;
  allocatedAmount: number;
  unallocatedAmount: number;
};

export type BudgetCardProps = {
  category: string;
  icon: ReactNode;
  spent: number;
  limit: number;
};

export type BudgetModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (budget: {
    category: string;
    limit: number;
  }) => void;
};