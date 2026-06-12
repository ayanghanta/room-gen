"use server";

import connectDB from "@/lib/connectDB";
import Design from "@/db/models/designRoomModel";

export default async function saveGenerationAction({
  designId,
  baseImage,
  generatedImage,
  tokenCost = 0,
  style = "",
  prompt = "",
}) {
  try {
    console.log({
      designId,
      baseImage,
      generatedImage,
    });
    await connectDB();

    const updatedDesign = await Design.findByIdAndUpdate(
      designId,
      {
        $push: {
          generations: {
            baseImage,
            generatedImage,
            tokenCost,
            style,
            prompt,
          },
        },
      },
      {
        new: true,
      },
    );

    if (!updatedDesign) {
      return {
        success: false,
        message: "Design room not found",
      };
    }

    return {
      success: true,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: error.message,
    };
  }
}
