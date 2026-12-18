import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import TransactionModal from "../components/transactions/TransactionModal";
import { useState } from "react";
import { MonthProvider } from "../context/MonthContext";

const DashboardLayout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTransactions, setRefreshTransactions] = useState(0);
  return (
    <MonthProvider>
      <div className="min-h-screen flex bg-background">
        <Sidebar onAddTransaction={() => setIsModalOpen(true)} />

        <main className="flex-1 min-w-0">
          <Outlet
            context={{
              onAddTransaction: () => setIsModalOpen(true),
              refreshTransactions,
            }}
          />
        </main>

        {isModalOpen && (
          <TransactionModal
            onClose={() => {
              setIsModalOpen(false);
            }}
            onSuccess={() => setRefreshTransactions((prev) => prev + 1)}
          />
        )}
      </div>
    </MonthProvider>
  );
};

export default DashboardLayout;
