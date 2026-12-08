

const Footer = () => {
  return (
     <footer className="bg-surface-low text-text-primary px-8 py-6">
          <div className=" mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-sm text-text-secondary/73">
                LeafLedger · Personal Budget & Expense Workspace
              </p>
            </div>

            <div className="text-xs text-text-secondary/73 flex gap-3">
                <a href="/dashboard">Dashboard</a>
                <a href="/dashboard/transitions">Transactions</a>
                <a href="/dashboard/budget">Budget planner</a>
                <a href="/dashboard/cashflow">Cashflow & savings</a>
            </div>
          </div>
        </footer>
  )
}

export default Footer