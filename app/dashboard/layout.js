import DashboardSidebar from "@/components/DashboardSidebar";

function Layout({ children }) {
  return (
    <div className="flex h-screen w-screen bg-[#F9FBFA] text-[#2D3436] antialiased overflow-hidden">
      <DashboardSidebar />
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

export default Layout;
