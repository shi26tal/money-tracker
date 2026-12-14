import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserTransactions , deleteTransaction } from "../services/transactionService";
import type { Transaction } from "../types/transctionType";
import Topbar from "../components/dashboard/Topbar";
import { useOutletContext } from "react-router-dom";
import EmptyTransaction from "../components/transactions/EmptyTransaction";
import TransactionTable from "../components/transactions/TransactionTable";

const TransactionsPage = () => {
  const { onAddTransaction, refreshTransactions } = useOutletContext<{
    onAddTransaction: () => void;
    refreshTransactions: number
  }>();

  // authLoading tells us whether Firebase is still checking the login session.
  const { user, loading: authLoading } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase may initially return user = null while checking whether someone is logged in. We don't want to mistake that temporary state for a logged-out user.
    if (authLoading) return;

    console.log("Auth loading:", authLoading);

    const fetchTransactions = async () => {
      if (!user) {
        setTransactions([]);
        setLoading(false);
        return;
      }
      console.log("Logged-in UID:", user?.uid);

      try {
        setLoading(true);

        // get datas
        const data = await getUserTransactions(user.uid);
        setTransactions(data);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [user, authLoading,refreshTransactions]);

  const handleDeleteTransaction = async (transactionId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    )

    if(!confirmed) return

    try {
      await deleteTransaction(transactionId);

      setTransactions((prev) => 
        prev.filter((transaction)=> transaction.id !== transactionId)
      )
    } catch (error) {
      console.error("Error deleting transaction:", error)
      alert("Failed to delete transaction. Please try again")
    }
  }

  return (
    <>
      <Topbar
        title="Expense & income tracker"
        subtitle="0 entries recorded for December"
      />
      <section className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 mb-6">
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

        {loading ? (
          <p className="text-center py-12">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <EmptyTransaction onAddTransaction={onAddTransaction} />
        ) : (
          <TransactionTable transactions={transactions} onDelete={handleDeleteTransaction} />
        )}
      </section>
    </>
  );
};

export default TransactionsPage;
