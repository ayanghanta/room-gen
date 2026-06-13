import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import DesignRoomModel from "@/db/models/designRoomModel";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const cookieStore = await cookies();

    // 1. Establish database baseline connection
    await connectDB();

    // 2. Query user validation endpoint
    const authResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
      {
        headers: { Cookie: cookieStore.toString() },
        cache: "no-store",
      },
    );

    if (!authResponse.ok) {
      return NextResponse.json(
        { error: "Unauthorized access attempt" },
        { status: 401 },
      );
    }

    const { user } = await authResponse.json();
    if (!user) {
      return NextResponse.json({ error: "Session expired" }, { status: 401 });
    }

    // 3. Pull design room blueprint confirming ownership bounds
    const designRoom = await DesignRoomModel.findOne({
      _id: id,
      userId: user._id,
    });

    if (!designRoom) {
      return NextResponse.json(
        { error: "Studio workspace design profile not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, data: designRoom },
      { status: 200 },
    );
  } catch (error) {
    console.error("Critical error in /api/design/[id]:", error);
    return NextResponse.json(
      { error: "Internal operational server fault" },
      { status: 500 },
    );
  }
}
