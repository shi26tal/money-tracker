
import type { BudgetCardProps } from "../../types/budgetType";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 2,
  }).format(amount);

const BudgetCard = ({
    id,
  category,
  icon,
  spent,
  limit,
  onAdjust,
  onDelete
}: BudgetCardProps) => {
  const percentage =
    limit > 0 ? (spent / limit) * 100 : 0;

  const remaining = limit - spent;

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the ${category} budget?`,
    );

    if (confirmed) {
      onDelete(id);
    }
  };

  return (
    <div className="bg-white border border-border rounded-2xl p-6">
      {/* Category information */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-surface-low p-3 rounded-xl text-primary">
            {icon}
          </div>

          <div>
            <h3 className="font-semibold text-text-primary">
              {category}
            </h3>
            <p className="text-sm text-text-secondary">
              {formatCurrency(spent)} of {formatCurrency(limit)}
            </p>
          </div>
        </div>

        <span className="text-xs font-medium bg-green-100 text-green-700 px-3 py-1 rounded-full">
          {Math.round(percentage)}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-100 rounded-full mt-6 overflow-hidden">
        <div
          className="h-full bg-primary rounded-full"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      {/* Remaining amount and actions */}
      <div className="flex items-center justify-between gap-2 mt-5 pt-4 border-t border-border">
        <p className="text-sm text-text-secondary">
          {formatCurrency(remaining)} left
        </p>

        <div className="flex items-center gap-3 text-sm">
          <button onClick={()=> onAdjust(id)} className="text-primary font-medium hover:underline">
            Adjust
          </button>

          <button onClick={handleDelete} className="text-red-600 hover:underline">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetCard;
