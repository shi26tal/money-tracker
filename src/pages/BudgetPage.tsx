import { CircleFadingPlus } from "lucide-react";
import Topbar from "../components/dashboard/Topbar";
import Button from "../components/Button";
import BudgetModal from "../components/budget/BudgetModal";
import { useState } from "react";

const BudgetPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div>
      <Topbar
        title="Budget category planner"
        subtitle="0 spending envelopes created"
      />

      <section className="p-6">
        <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4 justify-center">
          <div className="bg-surface-low p-3 rounded-full">
            <CircleFadingPlus color="#14532D" />
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-display text-2xl">No budget categories yet</h3>
            <p className="text-sm max-w-md text-center text-text-secondary/70">
              Create monthly spending envelopes like Groceries, Housing, or
              Dining to track how much you have left.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              label="Create first budget"
              variant="primary"
              onClick={() => setIsModalOpen(true)}
            />
          </div>
        </div>
      </section>
      <BudgetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(budget) => {
          console.log("New budget:", budget);
        }}
      />
    </div>
  );
};

export default BudgetPage;
