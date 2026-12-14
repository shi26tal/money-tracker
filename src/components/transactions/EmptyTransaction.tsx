import { ScrollText } from "lucide-react"
import Button from "../Button"


type EmptyTransactionProps = {
  onAddTransaction: () => void;
};

const EmptyTransaction = ({onAddTransaction}: EmptyTransactionProps) => {
  return (
     <div className="bg-white rounded-2xl border border-border p-12 flex flex-col items-center gap-4 justify-center">
          <div className="bg-surface-low p-3 rounded-full">
            <ScrollText color="#14532D" />
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-display text-2xl">No transactions yet</h3>
            <p className="text-sm max-w-md text-center text-text-secondary/70">
              Every paycheck or purchase you add will appear here with search,
              sorting, and category filters.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              label="Add first transaction"
              variant="primary"
              onClick={onAddTransaction}
            />
          </div>
        </div>
  )
}

export default EmptyTransaction