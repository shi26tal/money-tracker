import { Outlet } from "react-router-dom"
import Sidebar from "../components/dashboard/Sidebar"



const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex bg-background">
        <Sidebar />

        <main className="flex-1 min-w-0">
            <Outlet />
        </main>
       
    </div>
  )
}

export default DashboardLayout