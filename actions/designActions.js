"use server";

import DesignRoomModel from "@/db/models/designRoomModel";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function updateDesignRoomTitle(designId, newTitle) {
  try {
    if (!newTitle || !newTitle.trim()) {
      return { success: false, error: "Title cannot be empty." };
    }

    const cookieStore = await cookies();

    // 1. Authenticate user active session
    const authResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
      {
        headers: { Cookie: cookieStore.toString() },
        cache: "no-store",
      },
    );

    if (!authResponse.ok) {
      return { success: false, error: "Unauthorized operation." };
    }

    const authData = await authResponse.json();
    const user = authData?.user;

    if (!user?._id) {
      return { success: false, error: "Session missing." };
    }

    // 2. Perform scoped update matching user constraints
    const updatedDoc = await DesignRoomModel.findOneAndUpdate(
      { _id: designId, userId: user._id },
      { $set: { title: newTitle.trim() } },
      { new: true },
    );

    if (!updatedDoc) {
      return {
        success: false,
        error: "Blueprint not found or modification unauthorized.",
      };
    }

    revalidatePath("/dashboard");
    revalidatePath(`/dashboard/design/${designId}`);

    return { success: true, updatedTitle: updatedDoc.title };
  } catch (error) {
    console.error("Failed to run updateDesignRoomTitle Server Action:", error);
    return { success: false, error: "Internal operational server fault." };
  }
}

export async function makeDesignPublic(designId) {
  try {
    const cookieStore = await cookies();

    const authResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
      {
        headers: { Cookie: cookieStore.toString() },
        cache: "no-store",
      },
    );

    if (!authResponse.ok)
      return { success: false, error: "Unauthorized access" };
    const { user } = await authResponse.json();
    if (!user) return { success: false, error: "Session missing" };

    const updatedDoc = await DesignRoomModel.findOneAndUpdate(
      { _id: designId, userId: user._id },
      { $set: { public: true } },
      { new: true },
    );

    if (!updatedDoc)
      return { success: false, error: "Design workspace profile not found" };

    revalidatePath("/dashboard");
    revalidatePath(`/public-wall/${designId}`);

    return { success: true };
  } catch (error) {
    console.error("Failed to flag design blueprint visibility profile:", error);
    return { success: false, error: "Internal operational server fault" };
  }
}
