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

  </aside>
  );
};

export default Sidebar;
