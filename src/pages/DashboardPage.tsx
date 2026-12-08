import Topbar from "../components/dashboard/Topbar"

const DashboardPage = () => {
  return (
    <>
         <Topbar title="Monthly budget" subtitle="Welcome! Set up your first budget or log a tranaction to begin." />

         <section className="p-6">
            {/* main content of this dashboard */}
         </section>
    </>
  )
}

export default DashboardPage