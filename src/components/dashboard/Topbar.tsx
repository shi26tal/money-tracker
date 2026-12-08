import type { TopbarProps } from "../../types/Type"
import { ChevronLeft, ChevronRight, Download } from "lucide-react"


const Topbar = ({title,subtitle}: TopbarProps) => {
  return (
    <header className="bg-white border-b border-border px-6 py-5 flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-display font-semibold text-text-primary">
                {title}
            </h1>
            <p className="text-sm text-text-secondary mt-1">
                {subtitle}
            </p>
        </div>
        <div className="flex gap-3">
            <div className="p-2.5 bg-surface-low border items-center border-border rounded-lg flex gap-3">
                <ChevronLeft color="#404941" size={18} />
                <span className="text-sm">Dec 2026</span>
                <ChevronRight color="#404941" size={18} />
            </div>
            <div className="p-2.5 bg-surface-low border items-center border-border rounded-lg flex gap-3">
                <Download color="#404941" size={20} />
                <span className="text-sm">Export CSV</span>
            </div>
        </div>
    </header>
  )
}

export default Topbar