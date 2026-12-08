import { CreditCardPlus } from "lucide-react"
import Topbar from "../components/dashboard/Topbar"
import Button from "../components/Button"


const RecurringBillsPage = () => {
  return (
    <div>
        <Topbar title="Recurring bills" subtitle="0 scheduled bills for December" />
        <section className="p-6">
        <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4 justify-center">
          <div className="bg-surface-low p-3 rounded-full">
            <CreditCardPlus color="#14532D" />
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-display text-2xl">
              No recurring bills tracked
            </h3>
            <p className="text-sm max-w-md text-center text-text-secondary/70">
              Add rent, utilities, or subscriptions to see what's paid, due soon, or
upcoming each month.
            </p>
          </div>
          <div className="flex gap-2">
            <Button label="Add recurring bill" variant="primary" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default RecurringBillsPage