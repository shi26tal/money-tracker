import Logo from "../../assets/leaf.png";
import {
  LayoutDashboard,
  Receipt,
  ChartPie,
  TrendingUp,
  CalendarClock,
  Plus
} from "lucide-react";
import SidebarItem from "./SidebarItem";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
    const navigate = useNavigate()
  const navigationItems = [
    {
      label: "Dashboard",
      to: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Transactions",
      to: "/dashboard/transactions",
      icon: Receipt,
    },
    {
      label: "Budget planner",
      to: "/dashboard/budget",
      icon: ChartPie,
    },
    {
      label: "Cashflow & savings",
      to: "/dashboard/cashflow",
      icon: TrendingUp,
    },
    {
      label: "Recurring bills",
      to: "/dashboard/recurring-bills",
      icon: CalendarClock,
    },
  ];
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-border flex flex-col p-5">

    {/* Logo */}
    <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={()=> navigate("/")}>
      <img src={Logo} alt="LeafLedger logo" className="w-9 h-9" />
      <h1 className="text-xl font-bold text-primary">
        LeafLedger
      </h1>
    </div>

    {/* Add Transaction */}
    <button className="flex items-center justify-center gap-2 bg-primary text-white rounded-lg py-3 mb-7 hover:bg-primary-container transition">
      <Plus size={18} />
      <span className="text-sm font-medium">Add transaction</span>
    </button>

    {/* Navigation */}
    <nav className="flex flex-col gap-2">
      {navigationItems.map((item) => (
        <SidebarItem
          key={item.to}
          label={item.label}
          to={item.to}
          icon={item.icon}
        />
      ))}
    </nav>

    {/* profile */}
    <div className="mt-auto pt-5 border-t border-border/40">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#DCE5DA] flex items-center justify-center text-primary font-semibold">
                <span>SP</span>
            </div>

            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary">
                    New user
                </p>
                <p className="text-xs text-text-secondary truncate">
                   Personal budget
                </p>
            </div>
        </div>
    </div>

  </aside>
  );
};

export default Sidebar;
