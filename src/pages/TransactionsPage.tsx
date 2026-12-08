import Button from "../components/Button";
import Topbar from "../components/dashboard/Topbar";
import { ScrollText } from "lucide-react";

const TransactionsPage = () => {
  return (
    <>
      <Topbar
        title="Expense & income tracker"
        subtitle="0 entries recorded for December"
      />
      <section className="p-8">
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="p-6 rounded-2xl border border-border bg-white">
            <p className="text-xs text-text-secondary/70 mb-1">
              Total income received
            </p>
            <span className="text-3xl text-text-primary mb-1">$0.00</span>
            <p className="text-sm text-text-secondary/70">
              No income logged yet
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-white">
            <p className="text-xs text-text-secondary/70 mb-1">
              Total expenses
            </p>
            <span className="text-3xl text-text-primary mb-1">$0.00</span>
            <p className="text-sm text-text-secondary/70">
              No expenses logged yet
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-white">
            <p className="text-xs text-text-secondary/70 mb-1">Net cashflow</p>
            <span className="text-3xl text-text-primary mb-1">$0.00</span>
            <p className="text-sm text-text-secondary/70">
              Waiting for your first entry
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4 justify-center">
          <div className="bg-surface-low p-3 rounded-full">
            <ScrollText color="#14532D" />
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-display text-2xl">
             No transactions yet
            </h3>
            <p className="text-sm max-w-md text-center text-text-secondary/70">
              Every paycheck or purchase you add will appear here with search,
sorting, and category filters.
            </p>
          </div>
          <div className="flex gap-2">
            <Button label="Add first transaction" variant="primary" />
           
          </div>
        </div>
      </section>
    </>
  );
};

export default TransactionsPage;
