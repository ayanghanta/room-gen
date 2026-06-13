"use server";

import UserModel from "@/db/models/userModel";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function updateProfileName(newName) {
  try {
    if (!newName || !newName.trim()) {
      return { success: false, error: "Name cannot be blank." };
    }

    const cookieStore = await cookies();

    const authResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
      {
        headers: { Cookie: cookieStore.toString() },
        cache: "no-store",
      },
    );

    if (!authResponse.ok) {
      return { success: false, error: "Unauthorized profile action." };
    }

    const authData = await authResponse.json();
    const user = authData?.user;

    if (!user?._id) {
      return { success: false, error: "Authentication session missing." };
    }

    const updatedUser = await UserModel.findByIdAndUpdate(
      user._id,
      { $set: { name: newName.trim() } },
      { new: true },
    );

    if (!updatedUser) {
      return { success: false, error: "User profile record not found." };
    }

    revalidatePath("/dashboard/account");

    return { success: true, updatedName: updatedUser.name };
  } catch (error) {
    console.error("Failed to execute updateProfileName Server Action:", error);
    return { success: false, error: "Internal operational server fault." };
  }
}
