import Navbar from "../components/Navbar"
import { CircleCheck } from "lucide-react"

const LandingPage = () => {
  return (
    <>
        <Navbar />
        <main>
            {/* hero section */}
            <div className="px-8 py-12 grid grid-cols-12 gap-6">

                {/* left */}
                <div className="col-span-6">

                </div>
                {/* right */}
                <div className="col-span-6 bg-white rounded-2xl p-6">

                    <div className="flex justify-between pb-4 border-b border-[#EBEFED] mb-6">
                        <div className="flex flex-col">
                            <span>December 2026 preview</span>
                            <span>Left to spend</span>

                        </div>
                        <div className="flex gap-2 items-start h-fit">
                            <CircleCheck color="#14532D" />
                            <span>On track - 47%</span>

                        </div>
                        
                        
                    </div>

                    <div className="mb-6">
                        <span>$2,465.60</span>
                        {/* progress bar */}
                        <div className="w-full h-2.5 bg-[#EBEFED] rounded-full overflow-hidden">
                            <div className="h-full w-[47%] bg-primary rounded-full"></div>
                        </div>

                        <div className="flex justify-between">
                            <span>$2,184.40 spent</span>
                            <span>$4,650.00 budgeted</span>
                        </div>

                    </div>

                    <div className="grid grid-cols-12 gap-6 mb-6">
                        <div className="col-span-6 flex flex-col">
                            <span>Monthly income</span>
                            <span>$6,450.00</span>

                        </div>
                        <div className="col-span-6 flex flex-col">
                            <span>Planned savings</span>
                            <span>$1,800.00</span>

                        </div>
                    </div>

                    <div className="border-t border-[#EBEFED] pt-2">
                        <div className="flex justify-between">
                            <span>Groceries</span>
                            <span>$248.40</span>
                        </div>
                        {/* progress bar */}
                        <div className="w-full h-2.5 bg-[#EBEFED] rounded-full overflow-hidden">
                            <div className="h-full w-[34%] bg-primary rounded-full"></div>
                        </div>

                    </div>

                </div>

            </div>
            
        </main>
    </>
  )
}

export default LandingPage