import logo from "../assets/leaf.png"

const Navbar = () => {
  return (
    <nav className="bg-white flex flex-wrap justify-between p-3.5 px-4 md:px-8 border-b border-border items-center">
        {/* logo and text */}
        <div className="flex items-center gap-2 p-1">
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
            <button className="py-2 px-3 md:px-4 text-xs md:text-sm border border-border rounded-lgg">Log in</button>
            <button className="py-2 px-3 md:px-4 text-xs md:text-sm bg-primary text-white rounded-lg">Open dashboard</button>
        </div>


    </nav>
  )
}

export default Navbar

