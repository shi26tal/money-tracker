import { Outlet } from "react-router-dom"
import Sidebar from "../components/dashboard/Sidebar"
import TransactionModal from "../components/transactions/TransactionModal";
import { useState } from "react";



const DashboardLayout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="min-h-screen flex bg-background">
        <Sidebar onAddTransaction={()=> setIsModalOpen(true)} />

        <main className="flex-1 min-w-0">
            <Outlet context={{onAddTransaction: ()=> setIsModalOpen(true)}} />
        </main>

        {isModalOpen && (
        <TransactionModal
          onClose={() => setIsModalOpen(false)}
        />
      )}
       
    </div>
  )
}

export default DashboardLayout