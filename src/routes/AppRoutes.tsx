import { Route, Routes } from "react-router-dom"
import LandingPage from "../pages/LandingPage"
import LoginPage from "../pages/LoginPage"
import DashboardPage from "../pages/DashboardPage"
import DashboardLayout from "../layouts/DashboardLayout"
import TransactionsPage from "../pages/TransactionsPage"
import BudgetPage from "../pages/BudgetPage"
import CashflowPage from "../pages/CashflowPage"
import RecurringBillsPage from "../pages/RecurringBillsPage"



const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />}></Route>
            <Route path="transactions" element={<TransactionsPage />} />
            <Route path="budget" element={<BudgetPage />} />
            <Route path="cashflow" element={<CashflowPage />} />
            <Route path="recurring-bills" element={<RecurringBillsPage />} />
        </Route>
    </Routes>
  )
}

export default AppRoutes