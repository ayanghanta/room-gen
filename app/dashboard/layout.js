import DashboardSidebar from "@/components/DashboardSidebar";
import { DesignRoomProvider } from "@/lib/context/DesignsRoomContext";

function Layout({ children }) {
  return (
    <DesignRoomProvider>
      <div className="flex h-screen w-screen bg-[#F9FBFA] text-[#2D3436] antialiased overflow-hidden">
        <DashboardSidebar />
        <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
          {children}
        </div>
      </div>
    </DesignRoomProvider>
  );
}

export default Layout;
