import type { Transaction } from "../../types/transctionType";

type TransactionTableProps = {
  transactions: Transaction[];
};

const TransactionTable = ({ transactions }: TransactionTableProps) => {
  return (
    <div className="bg-white rounded-2xl border border-border overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-border">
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

              <td className="px-5 py-4 text-sm">Delete</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
