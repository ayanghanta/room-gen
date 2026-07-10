import DesignPageHeader from "@/components/design_page/DesignPageHeader";
import DesignRoomStateInitializer from "@/components/DesignRoomStateInitializer";
import DeisgnPageMainSection from "@/components/ui/DeisgnPageMainSection";
import DesignRoomModel from "@/db/models/designRoomModel";
import connectDB from "@/lib/connectDB";
import { DesignRoomProvider } from "@/lib/context/DesignsRoomContext";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function page({ params }) {
  const { designId } = await params;

  const cookieStore = await cookies();

  await connectDB();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    redirect("/login");
  }

  const data = await response.json();

  const user = data.user;

  if (!user) redirect("/login");

  const designRoomData = await DesignRoomModel.findOne({
    _id: designId,
    userId: user._id,
  });

  if (!designRoomData) {
    redirect("/dashboard");
  }

  const serializedData = JSON.parse(JSON.stringify(designRoomData));

  return (
    <main className="flex-1 h-screen overflow-hidden bg-white flex flex-col antialiased text-[#2D3436]">
      <DesignPageHeader designRoomDetails={serializedData} />
      <DeisgnPageMainSection designId={designId} />
      <DesignRoomStateInitializer initialData={serializedData} />
    </main>
  );
}

export default page;
