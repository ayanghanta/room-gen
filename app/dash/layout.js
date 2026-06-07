import DashboardSidebar from "@/components/DashboardSidebar";

function Layout({ children }) {
  return (
    <div className="flex h-screen bg-[#F9FBFA] text-[#2D3436] antialiased">
      <DashboardSidebar />
      {children}
    </div>
  );
}

export default Layout;
