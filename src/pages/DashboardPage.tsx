import Button from "../components/Button";
import Topbar from "../components/dashboard/Topbar";
import { Wallet } from "lucide-react";

const DashboardPage = () => {
  return (
    <>
      <Topbar
        title="Monthly budget"
        subtitle="Welcome! Set up your first budget or log a transaction to begin."
      />

      <section className="p-8">
        <div className="bg-white rounded-2xl border border-border p-6 mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-text-primary">Left to spend in December</span>
            <div className="px-3 py-1 bg-[#EBEFED] rounded-full text-text-primary text-xs">
              <span>No budget set</span>
            </div>
          </div>
          <div>
            <span className="text-text-primary text-5xl font-semibold">
              $0.00
            </span>
          </div>
          <div className="w-full h-2.5 bg-[#EBEFED] rounded-full overflow-hidden my-6">
            <div className="h-full w-[0%] bg-primary rounded-full"></div>
          </div>

          <div className="pt-4 border-t border-border/50 grid grid-cols-3 gap-4">
            <div className="flex flex-col p-4 gap-1 bg-surface-low rounded-xl">
              <span className="text-text-secondary text-xs">
                Monthly income
              </span>
              <span className="text-xl font-semibold ">$0.00</span>
            </div>
            <div className="flex flex-col p-4 gap-1 bg-surface-low rounded-xl">
              <span className="text-text-secondary text-xs">
                Total expenses
              </span>
              <span className="text-xl font-semibold ">$0.00</span>
            </div>
            <div className="flex flex-col p-4 gap-1 bg-surface-low rounded-xl">
              <span className="text-text-secondary text-xs">Saving pots</span>
              <span className="text-xl font-semibold ">$0.00</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4 justify-center">
          <div>
            <Wallet color="#14532D" />
          </div>
          <div className="flex flex-col items-center">
            <h3>Your December ledger is empty</h3>
            <p>
              Start by logging your monthly income or first expense, or create
              your first budget category.
            </p>
          </div>
          <div>
            <Button label="Log first transaction" variant="primary" />
            <Button label="Create a budget" variant="outline" />
          </div>
        </div>
      </section>
    </>
  );
};

export default DashboardPage;
