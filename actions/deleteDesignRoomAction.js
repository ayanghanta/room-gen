"use server";

import DesignRoomModel from "@/db/models/designRoomModel";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function deleteDesignRoom(designId) {
  try {
    const cookieStore = await cookies();

    const authResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
      {
        headers: {
          Cookie: cookieStore.toString(),
        },
        cache: "no-store",
      },
    );

    if (!authResponse.ok) {
      return { success: false, error: "Unauthorized. Please log in again." };
    }

    const authData = await authResponse.json();
    const user = authData?.user;

    if (!user || !user._id) {
      return { success: false, error: "User session not found." };
    }

    const deletedDocument = await DesignRoomModel.findOneAndDelete({
      _id: designId,
      userId: user._id,
    });

    // 3. Purge the Next.js server cache for the dashboard so the grid updates instantly
    revalidatePath("/dashboard");

    return { success: true, message: "Design room successfully Deleted." };
  } catch (error) {
    console.error("Failed to execute deleteDesignRoom Server Action:", error);
    return {
      success: false,
      error: "Internal server error occurred while deleting.",
    };
  }
}
