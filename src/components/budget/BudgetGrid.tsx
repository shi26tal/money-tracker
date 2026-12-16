
import {
  House,
  ShoppingBasket,
  Coffee,
  Car,
  ShoppingBag,
  HeartPulse,
  Monitor,
  Plane,
} from "lucide-react";

import BudgetCard from "./BudgetCard";

const budgetCategories = [
  {
    id: 1,
    category: "Housing & Utilities",
    icon: <House size={20} />,
    spent: 18000,
    limit: 25000,
  },
  {
    id: 2,
    category: "Groceries",
    icon: <ShoppingBasket size={20} />,
    spent: 8500,
    limit: 12000,
  },
  {
    id: 3,
    category: "Dining & Coffee",
    icon: <Coffee size={20} />,
    spent: 4500,
    limit: 6000,
  },
  {
    id: 4,
    category: "Transport & Fuel",
    icon: <Car size={20} />,
    spent: 3000,
    limit: 5000,
  },
  {
    id: 5,
    category: "Shopping & Home",
    icon: <ShoppingBag size={20} />,
    spent: 7000,
    limit: 8000,
  },
  {
    id: 6,
    category: "Health & Wellness",
    icon: <HeartPulse size={20} />,
    spent: 1500,
    limit: 4000,
  },
  {
    id: 7,
    category: "Subscriptions",
    icon: <Monitor size={20} />,
    spent: 1200,
    limit: 2000,
  },
  {
    id: 8,
    category: "Travel & Weekend",
    icon: <Plane size={20} />,
    spent: 2500,
    limit: 5000,
  },
];

const BudgetGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {budgetCategories.map((budget) => (
        <BudgetCard key={budget.id} {...budget} />
      ))}
    </div>
  );
};

export default BudgetGrid;
