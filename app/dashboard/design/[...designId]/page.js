import DesignPageHeader from "@/components/design_page/DesignPageHeader";
import DeisgnPageMainSection from "@/components/ui/DeisgnPageMainSection";

async function page({ params }) {
  const { designId } = await params;
  return (
    <main className="flex-1 h-screen overflow-hidden bg-white flex flex-col antialiased text-[#2D3436]">
      <DesignPageHeader />
      <DeisgnPageMainSection designId={designId} />
    </main>
  );
}

export default page;
