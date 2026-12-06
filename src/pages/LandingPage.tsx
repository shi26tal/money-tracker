import Navbar from "../components/Navbar";
import {
  ArrowRight,
  ChartPie,
  Receipt,
  TrendingUp,
  CircleCheck,
} from "lucide-react";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* hero section */}
        <section className="px-8 py-10 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* left */}
          <div className="col-span-6 py-9">
            <h1 className="text-2xl md:text-4xl mb-4 font-display font-bold text-primary leading-tight">
              Calm clarity for every dollar you earn and spend.
            </h1>

            <p className="text-text-secondary text-base leading-relaxed max-w-lg mb-6">
              Track daily expenses, log paychecks, and keep your monthly
              category budgets on pace, without cluttered spreadsheets or noisy
              alerts.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-primary-container transition">
                <ArrowRight size={18} />
                Open monthly budget
              </button>

              <button className="flex items-center gap-2 border border-border text-primary px-4 py-2.5 rounded-lg hover:bg-surface-low transition">
                View expense tracker
              </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border mt-4">
              <div>
                <h3 className="text-xl font-display font-bold text-primary">
                  30 sec
                </h3>
                <p className="text-xs text-text-secondary mt-1">
                  To log an entry
                </p>
              </div>

              <div>
                <h3 className="text-xl font-display font-bold text-primary">
                  8 envelopes
                </h3>
                <p className="text-xs text-text-secondary mt-1">
                  Monthly categories
                </p>
              </div>

              <div>
                <h3 className="text-xl font-display font-bold text-primary">
                  100%
                </h3>
                <p className="text-xs text-text-secondary mt-1">
                  Clear cashflow view
                </p>
              </div>
            </div>
          </div>

          {/* right */}
          <div className="col-span-6 bg-white rounded-2xl border border-border p-4 md:p-6">
            <div className="flex justify-between pb-4 border-b border-[#EBEFED] mb-6">
              <div className="flex flex-col">
                <span className="text-xs text-text-secondary">
                  December 2026 preview
                </span>
                <span className="text-lg font-semibold text-text-primary">
                  Left to spend
                </span>
              </div>
              <div className="flex gap-2 items-center h-fit px-3 py-1 rounded-full bg-[#DCFCE7] text-primary-container">
                <CircleCheck size={16} color="#14532D" />
                <span className="text-xs font-medium">On track · 47%</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-6">
              <span className="text-3xl md:text-4xl font-display font-semibold text-text-primary">
                $2,465.60
              </span>
              {/* progress bar */}
              <div className="w-full h-2.5 bg-[#EBEFED] rounded-full overflow-hidden">
                <div className="h-full w-[47%] bg-primary rounded-full"></div>
              </div>

              <div className="flex justify-between text-xs text-text-secondary ">
                <span>$2,184.40 spent</span>
                <span>$4,650.00 budgeted</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex flex-col p-4 rounded-xl bg-surface-low">
                <span className="text-xs text-text-secondary">
                  Monthly income
                </span>
                <span className="font-mono text-lg font-semibold text-secondary">
                  $6,450.00
                </span>
              </div>
              <div className="p-4 rounded-xl bg-surface-low flex flex-col">
                <span className="text-xs text-text-secondary">
                  Planned savings
                </span>
                <span className="font-mono text-lg font-semibold text-primary">
                  $1,800.00
                </span>
              </div>
            </div>

            <div className="border-t border-[#EBEFED] pt-4">
              <div className="flex justify-between items-center pb-2">
                <span className="text-sm font-medium text-text-primary">
                  Groceries
                </span>
                <span className="text-sm font-mono text-text-secondary">
                  $248.40 / $650.00
                </span>
              </div>
              {/* progress bar */}
              <div className="w-full h-2.5 bg-[#EBEFED] rounded-full overflow-hidden">
                <div className="h-full w-[34%] bg-primary rounded-full"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features section */}
        <section className="px-8 py-10 bg-surface-low border-y border-border">
          <div >
            <div className="max-w-2xl mb-8">
              <h4 className="text-text-primary text-2xl">
                Everything you need for your monthly routine
              </h4>

              <p className="text-text-secondary/73 text-[16px] leading-relaxed">
                Jump straight into any workspace view to log spending, tune
                limits, or review savings progress.
              </p>
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Expense tracker */}
              <div className="bg-surface p-6 rounded-xl border border-border flex flex-col gap-2.5">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-surface-low text-primary flex items-center justify-center">
                    <Receipt size={24} className="text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-text-primary">
                    Expense & income tracker
                  </h3>

                  <p className="text-sm text-text-secondary/73 leading-relaxed">
                    Record your daily expenses and income. Keep all your
                    transactions organised in one place.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <span className="text-sm text-primary">Open tracker</span>
                  <ArrowRight size={16} className="text-primary" />
                </div>
              </div>

              {/* Budget planner */}
              <div className="bg-surface p-6 rounded-xl border border-border flex flex-col gap-2">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-surface-low text-primary flex items-center justify-center">
                    <ChartPie size={24} className="text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-text-primary">
                    Budget category planner
                  </h3>

                  <p className="text-sm text-text-secondary/73 leading-relaxed">
                    Allocate your monthly income across spending envelopes and
                    adjust limits as your month evolves.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <span className="text-sm text-primary">Plan categories</span>
                  <ArrowRight size={16} className="text-primary" />
                </div>
              </div>

              {/* Savings and cashflow */}
              <div className="bg-surface p-6 rounded-xl border border-border flex flex-col gap-2">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-surface-low text-primary flex items-center justify-center">
                    <TrendingUp size={24} className="text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-text-primary">
                    Savings & cashflow
                  </h3>

                  <p className="text-sm text-text-secondary/73 leading-relaxed">
                    Compare six months of income versus spending and watch your
                    emergency and travel goals grow.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <span className="text-sm text-primary">View cashflow</span>
                  <ArrowRight size={16} className="text-primary" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-surface-low text-text-primary px-8 py-6">
          <div className=" mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-sm text-text-secondary/73">
                LeafLedger · Personal Budget & Expense Workspace
              </p>
            </div>

            <div className="text-xs text-text-secondary/73 flex gap-3">
                <a href="">Dashboard</a>
                <a href="">Transactions</a>
                <a href="">Budget planner</a>
                <a href="">Cashflow & savings</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};

export default LandingPage;
