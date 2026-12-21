import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getUserTransactions,
  deleteTransaction,
} from "../services/transactionService";
import type { Transaction } from "../types/transctionType";
import Topbar from "../components/dashboard/Topbar";
import { useOutletContext } from "react-router-dom";
import EmptyTransaction from "../components/transactions/EmptyTransaction";
import TransactionTable from "../components/transactions/TransactionTable";
import { Search } from "lucide-react";
import { useMonth } from "../context/MonthContext";

const TransactionsPage = () => {
  const { onAddTransaction, refreshTransactions } = useOutletContext<{
    onAddTransaction: () => void;
    refreshTransactions: number;
  }>();

  // authLoading tells us whether Firebase is still checking the login session.
  const { user, loading: authLoading } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // filter
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest");

  const { selectedMonth, monthLabel } = useMonth();

  useEffect(() => {
    // Firebase may initially return user = null while checking whether someone is logged in. We don't want to mistake that temporary state for a logged-out user.
    if (authLoading) return;

    // console.log("Auth loading:", authLoading);

    const fetchTransactions = async () => {
      if (!user) {
        setTransactions([]);
        setLoading(false);
        return;
      }
      // console.log("Logged-in UID:", user?.uid);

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
  }, [user, authLoading, refreshTransactions]);

  // Get transactions belonging to the selected month
  const monthlyTransactions = useMemo(() => {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();

    const startOfMonth = new Date(year, month, 1).getTime();
    const startOfNextMonth = new Date(year, month + 1, 1).getTime();

    return transactions.filter((transaction) => {
      const transactionDate = transaction.date.toMillis();

      return (
        transactionDate >= startOfMonth && transactionDate < startOfNextMonth
      );
    });
  }, [transactions, selectedMonth]);

  const handleDeleteTransaction = async (transactionId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?",
    );

    if (!confirmed) return;

    try {
      await deleteTransaction(transactionId);

      setTransactions((prev) =>
        prev.filter((transaction) => transaction.id !== transactionId),
      );
    } catch (error) {
      console.error("Error deleting transaction:", error);
      alert("Failed to delete transaction. Please try again");
    }
  };

  // filter
  const filteredTransactions = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return monthlyTransactions
      .filter((transaction) => {
        const matchesSearch =
          transaction.merchant.toLowerCase().includes(search) ||
          transaction.category.toLowerCase().includes(search);

        const matchesType =
          filterType === "all" || transaction.type === filterType;

        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        const dateA = a.date.toMillis();
        const dateB = b.date.toMillis();

        switch (sortOrder) {
          case "oldest":
            return dateA - dateB;

          case "highest":
            return b.amount - a.amount;

          case "lowest":
            return a.amount - b.amount;

          default:
            return dateB - dateA;
        }
      });
  }, [monthlyTransactions, searchTerm, filterType, sortOrder]);

  const totalIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpenses = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const netCashflow = totalIncome - totalExpenses;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <>
      <Topbar
        title="Expense & income tracker"
        subtitle={`${monthlyTransactions.length} entries recored for ${monthLabel}`}
      />
      <section className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 mb-6">
          <div className="p-6 rounded-2xl border border-border bg-white">
            <p className="text-xs text-text-secondary/70 mb-1">
              Total income received
            </p>
            <span className="text-3xl text-text-primary mb-1">
              {formatCurrency(totalIncome)}
            </span>
            <p className="text-sm text-text-secondary/70">
              {totalIncome > 0 ? "Income recorded" : "No income logged yet"}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-white">
            <p className="text-xs text-text-secondary/70 mb-1">
              Total expenses
            </p>
            <span className="text-3xl text-text-primary mb-1">
              {formatCurrency(totalExpenses)}
            </span>
            <p className="text-sm text-text-secondary/70">
              {totalExpenses > 0
                ? "Expenses recorded"
                : "No expenses logged yet"}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-white">
            <p className="text-xs text-text-secondary/70 mb-1">Net cashflow</p>
            <span
              className={`text-3xl mb-1 ${
                netCashflow >= 0 ? "text-green-700" : "text-red-600"
              }`}
            >
              {formatCurrency(netCashflow)}
            </span>
            <p className="text-sm text-text-secondary/70">
              {netCashflow >= 0 ? "Positive cashflow" : "Negative cashflow"}
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 bg-white border border-border rounded-t-2xl">
          {/* Search */}
          <div className="relative w-full lg:max-w-md">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              placeholder="Search merchant or category"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-border outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Sort and Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-4 py-3 rounded-xl border border-border bg-gray-50 outline-none"
            >
              <option value="latest">Sort: Latest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="highest">Highest amount</option>
              <option value="lowest">Lowest amount</option>
            </select>

            {[
              { label: "All", value: "all" },
              { label: "Expenses", value: "expense" },
              { label: "Income", value: "income" },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setFilterType(filter.value)}
                className={`px-5 py-3 rounded-xl border font-medium transition-colors ${
                  filterType === filter.value
                    ? "bg-primary text-white border-primary"
                    : "bg-gray-50 text-text-secondary border-border hover:bg-gray-100"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="text-center py-12">Loading transactions...</p>
        ) : monthlyTransactions.length === 0 ? (
          <EmptyTransaction onAddTransaction={onAddTransaction} />
        ) : (
          <TransactionTable
            transactions={filteredTransactions}
            onDelete={handleDeleteTransaction}
          />
        )}
      </section>
    </>
  );
};

export default TransactionsPage;
