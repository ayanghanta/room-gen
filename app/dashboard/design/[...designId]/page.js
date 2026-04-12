import DesignControlSection from "@/components/design_page/DesignControlSection";
import DesignPageHeader from "@/components/design_page/DesignPageHeader";
import DesignPreviewArea from "@/components/design_page/DesignPreviewArea";

async function page() {
  return (
    <main className="flex-1 h-screen overflow-hidden bg-white flex flex-col antialiased text-[#2D3436]">
      <DesignPageHeader />
      <div className="flex flex-1 overflow-hidden">
        <DesignPreviewArea />
        <DesignControlSection />
      </div>
    </main>
  );
}

export default page;
