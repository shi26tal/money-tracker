import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type MonthContextType = {
  selectedMonth: Date;
  monthKey: string;
  monthLabel: string;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
};

const MonthContext = createContext<MonthContextType | undefined>(undefined);

export const MonthProvider = ({ children }: { children: ReactNode }) => {
  const [selectedMonth, setSelectedMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );

  const goToPreviousMonth = () => {
    setSelectedMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
    );
  };

  const goToNextMonth = () => {
    setSelectedMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
    );
  };

  const monthKey = `${selectedMonth.getFullYear()}-${String(
    selectedMonth.getMonth() + 1,
  ).padStart(2, "0")}`;

  const monthLabel = selectedMonth.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <MonthContext.Provider
      value={{
        selectedMonth,
        monthKey,
        monthLabel,
        goToPreviousMonth,
        goToNextMonth,
      }}
    >
      {children}
    </MonthContext.Provider>
  );
};

export const useMonth = () => {
  const context = useContext(MonthContext);

  if (!context) {
    throw new Error("useMonth must be used inside MonthProvider");
  }

  return context;
};