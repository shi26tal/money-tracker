import { NavLink } from "react-router-dom"
import type { SidebarItemProps } from "../../types/Type"


// end prop tells React Router to match the exact URL rather than treating nested URLs as active.
const SidebarItem = ({label, to, icon:Icon  }:SidebarItemProps) => {
  return (
    <NavLink 
    to={to} 
    end 
    className={({isActive})=> 
        `flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition ${
        isActive 
        ? "bg-[#DCE5DA] text-primary font-medium"
        : "text-text-secondary hover:bg-surface-low"
    }`}>
        <Icon size={19} />
        <span>{label}</span>

    </NavLink>
  )
}

export default SidebarItem