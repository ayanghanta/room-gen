"use server";

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/connectDB";
import Design from "@/db/models/designRoomModel";

export default async function createNewDesignRoomAction() {
  try {
    await connectDB();

    const token = (await cookies()).get("token")?.value;

    if (!token) {
      return {
        success: false,
        message: "Please login to create design",
      };
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const design = await Design.create({
      userId: decoded.userId,
      generations: [],
    });

    return {
      success: true,
      _id: design._id.toString(),
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}
