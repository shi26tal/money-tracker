import { PiggyBank } from "lucide-react";
import Topbar from "../components/dashboard/Topbar";
import Button from "../components/Button";

const CashflowPage = () => {
  return (
    <div>
      <Topbar
        title="Savings & cashflow overview"
        subtitle="No saving pots or cashflow history yet"
      />
      <section className="p-6">
        <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4 justify-center">
          <div className="bg-surface-low p-3 rounded-full">
            <PiggyBank color="#14532D" />
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-display text-2xl">
              Create your first saving pot
            </h3>
            <p className="text-sm max-w-md text-center text-text-secondary/70">
              Set a target for an emergency fund, upcoming trip, or big purchase
              and add or withdraw money anytime.
            </p>
          </div>
          <div className="flex gap-2">
            <Button label="Create saving pot" variant="primary" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CashflowPage;
