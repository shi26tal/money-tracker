import { useNavigate } from "react-router-dom"
import logo from "../assets/leaf.png"
import Button from "./Button"

const Navbar = () => {
    const navigate = useNavigate()

  return (
    <nav className="bg-white flex flex-wrap justify-between p-3.5 px-4 md:px-8 border-b border-border items-center">
        {/* logo and text */}
        <div className="flex items-center gap-2 p-1 cursor-pointer" onClick={()=> navigate('/')}>
            <img src={logo} alt="Logo" className="bg-while"/>
            <h1 className="text-lg md:text-xl font-bold text-primary">LeafLedger</h1>
        </div>

        <div className="hidden md:flex flex-wrap gap-4 lg:gap-6 text-xs lg:text-sm text-text-secondary">
            <span>Features</span>
            <span>Transactions</span>
            <span>Budget planner</span>
            <span>Cashflow & savings</span>
        </div>

        <div className="flex gap-2">
            <Button label="Log in" variant="outline" onClick={()=> navigate("/login")} />
            <Button label="Open dashnoard" variant="primary" onClick={()=> navigate("/dashboard")} />
        </div>


    </nav>
  )
}

export default Navbar

