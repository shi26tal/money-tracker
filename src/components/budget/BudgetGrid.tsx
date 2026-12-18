
import {
  House,
  ShoppingBasket,
  Coffee,
  Car,
  Plane,
  ShoppingBag,
  Clapperboard,
  HeartPulse,
  GraduationCap,
  Monitor,
  Tag,
} from "lucide-react";

import BudgetCard from "./BudgetCard";
import type { Budget } from "../../services/budgetService";

type BudgetGridProps = {
  budgets: Budget[];
  getCategorySpending: (category: string) => number
  onAdjust: (budgetId: string) => void
  onDelete: (budgetId: string)=> void
};

const getCategoryIcon = (category: string) => {
  switch (category.trim().toLowerCase()) {
    case "housing & utilities":
      return <House size={20} />;

    case "groceries":
      return <ShoppingBasket size={20} />;

    case "dining & coffee":
      return <Coffee size={20} />;

    case "transport":
      return <Car size={20} />;

    case "travel & weekend":
      return <Plane size={20} />;

    case "shopping":
      return <ShoppingBag size={20} />;

    case "entertainment":
      return <Clapperboard size={20} />;

    case "healthcare":
      return <HeartPulse size={20} />;

    case "education":
      return <GraduationCap size={20} />;

    case "subscriptions":
      return <Monitor size={20} />;

    case "other":
    default:
      return <Tag size={20} />;
  }
};

const BudgetGrid = ({ budgets,getCategorySpending,onAdjust ,onDelete}: BudgetGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {budgets.map((budget) => (
        <BudgetCard
          key={budget.id}
          id={budget.id}
          category={budget.category}
          icon={getCategoryIcon(budget.category)}
          spent={getCategorySpending(budget.category)}
          limit={budget.limit}
          onAdjust={onAdjust}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default BudgetGrid;
