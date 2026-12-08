import Topbar from "../components/dashboard/Topbar";

const DashboardPage = () => {
  return (
    <>
      <Topbar
        title="Monthly budget"
        subtitle="Welcome! Set up your first budget or log a transaction to begin."
      />

      <section className="p-8">
        <div className="bg-white rounded-2xl border border-border p-6">
          <div className="flex justify-between mb-2">
            <span className="text-text-primary">Left to spend in December</span>
            <div className="px-3 py-1 bg-[#EBEFED] rounded-full text-text-primary text-xs">
              <span>No budget set</span>
            </div>
          </div>
          <div>
            <span className="text-text-primary text-5xl font-semibold">
              $0.00
            </span>
          </div>
          <div className="w-full h-2.5 bg-[#EBEFED] rounded-full overflow-hidden my-6">
            <div className="h-full w-[0%] bg-primary rounded-full"></div>
          </div>

          <div className="pt-4 border-t border-border/50 grid grid-cols-3">
            
          </div>
        </div>
      </section>
    </>
  );
};

export default DashboardPage;
