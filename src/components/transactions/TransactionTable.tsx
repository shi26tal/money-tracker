import { Trash } from "lucide-react";
import type { Transaction } from "../../types/transctionType";

type TransactionTableProps = {
  transactions: Transaction[];
  onDelete: (transactionId: string) => void;
};

const TransactionTable = ({
  transactions,
  onDelete,
}: TransactionTableProps) => {
  return (
    <div className="bg-white rounded-b-2xl border-x border-b border-border w-full overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-225 text-left">
          <thead className="bg-[#EBEFED] border-b text-text-secondary border-border">
            <tr>
              <th className="px-5 py-4 text-sm font-medium">Date</th>
              <th className="px-5 py-4 text-sm font-medium">Merchant</th>
              <th className="px-5 py-4 text-sm font-medium">Title</th>
              <th className="px-5 py-4 text-sm font-medium">Category</th>
              <th className="px-5 py-4 text-sm font-medium">Type</th>
              <th className="px-5 py-4 text-sm font-medium">Amount</th>
              <th className="px-5 py-4 text-sm font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-border">
                <td className="px-5 py-4 text-sm">
                  {transaction.date.toDate().toLocaleDateString("en-NP")}
                </td>

                <td className="px-5 py-4 text-sm font-medium">
                  {transaction.merchant}
                </td>

                <td className="px-5 py-4 text-sm">{transaction.title}</td>

                <td className="px-5 py-4 text-sm">{transaction.category}</td>

                <td className="px-5 py-4 text-sm">{transaction.type}</td>

                <td
                  className={`px-5 py-4 text-sm font-medium ${
                    transaction.type === "income"
                      ? "text-green-700"
                      : "text-red-600"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {new Intl.NumberFormat("en-NP", {
                    style: "currency",
                    currency: "NPR",
                  }).format(transaction.amount)}
                </td>

                <td className="px-5 py-4 text-sm text-center">
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="inline-flex items-center justify-center text-red-600 hover:text-red-800 font-medium"
                  >
                    <Trash size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
