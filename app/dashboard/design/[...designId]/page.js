import DesignPageHeader from "@/components/design_page/DesignPageHeader";
import DeisgnPageMainSection from "@/components/ui/DeisgnPageMainSection";

async function page() {
  return (
    <main className="flex-1 h-screen overflow-hidden bg-white flex flex-col antialiased text-[#2D3436]">
      <DesignPageHeader />
      <DeisgnPageMainSection />
    </main>
  );
}

export default page;
