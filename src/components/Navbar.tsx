import logo from "../assets/leaf.png"

const Navbar = () => {
  return (
    <div className="bg-white flex justify-between p-3.5 px-8 border-b border-border items-center">
        {/* logo and text */}
        <div className="flex items-center gap-2 p-1">
            <img src={logo} alt="Logo" className="bg-while"/>
            <h1>LeafLedger</h1>
        </div>

        <div className="flex gap-6 text-sm text-body text-text-secondary">
            <span>Features</span>
            <span>Transactions</span>
            <span>Budget planner</span>
            <span>Cashflow & savings</span>
        </div>

        <div className="flex gap-2">
            <button className="py-2 px-4 border border-border rounded-lg">Log in</button>
            <button className="py-2 px-4 bg-primary text-white rounded-lg">Open dashboard</button>
        </div>


    </div>
  )
}

export default Navbar

