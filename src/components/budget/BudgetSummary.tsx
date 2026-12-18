import type { BudgetSummaryProps } from "../../types/budgetType";
import Button from "../Button";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 2,
  }).format(amount);

const BudgetSummary = ({
  monthlyIncome,
  allocatedAmount,
  unallocatedAmount,
  onAddBudget,
}: BudgetSummaryProps) => {
  const allocationPercentage =
    monthlyIncome > 0
      ? Math.min((allocatedAmount / monthlyIncome) * 100, 100)
      : 0;

  return (
    <div className="bg-white rounded-2xl border border-border p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
        <div>
          <p className="text-sm text-text-secondary">
            Expected monthly income
          </p>
          <h2 className="text-2xl font-semibold mt-1">
            {formatCurrency(monthlyIncome)}
          </h2>
        </div>

        <div>
          <p className="text-sm text-text-secondary">
            Allocated to categories
          </p>
          <h2 className="text-2xl font-semibold text-primary mt-1">
            {formatCurrency(allocatedAmount)}
            {monthlyIncome > 0 && `(${Math.round(allocationPercentage)}%)`}
          </h2>
        </div>

        <div>
          <p className="text-sm text-text-secondary">
            Unallocated savings
          </p>
          <h2 className="text-2xl font-semibold text-secondary mt-1">
            {formatCurrency(unallocatedAmount)}
          </h2>
        </div>

        <div className="flex xl:justify-end">
          <Button
            label="Add budget"
            variant="primary"
            onClick={onAddBudget}
          />
        </div>
      </div>

      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mt-6">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${allocationPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default BudgetSummary;
