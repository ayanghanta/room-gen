"use server";

import { promptFroNewImageGeneration } from "@/utils/buildPromt";
import { GoogleGenAI } from "@google/genai";
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
import fs from "fs/promises";
import path from "path";

export async function generateNewDesignActionTesting(formData) {
  try {
    const imageFile = formData.get("baseImage");
    const roomType = formData.get("roomType");
    const roomAesthetic = formData.get("roomAsethetic");
    const roomColorTone = formData.get("roomColorTone");

    // console.log({ imageFile, roomType, roomAesthetic, roomColorTone });

    if (!imageFile) throw new Error("Please provide your image!");

    const bytes = await imageFile.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString("base64");

    const contents = [
      {
        text: promptFroNewImageGeneration({
          roomType,
          roomAesthetic,
          roomColorTone,
        }),
      },
      { inlineData: { mimeType: imageFile.type, data: base64Image } },
    ];

    // GEMINI API CALL
    /*
    const response = await genAI.models.generateContent({
      model: process.env.GEIMI_IMAGE_GEN_MODEL,
      contents: contents,
    });
    */

    const filePath = path.join(process.cwd(), "dev", "res.json");
    const response = JSON.parse(await fs.readFile(filePath, "utf8"));

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    // await fs.writeFile(filePath, parts);

    // console.log(parts);

    let generatedImage = null;

    for (const part of parts) {
      if (part.inlineData) {
        generatedImage = part.inlineData.data;
      }
    }

    if (!generatedImage) {
      throw new Error("No image returned from Gemini");
    }

    return {
      success: true,
      image: `data:image/png;base64,${generatedImage}`,
    };
  } catch (err) {
    console.log(err);
    return { success: false, message: "Something went wrong! try again." };
  }
}
//   await new Promise((res, rej) => {
//     setTimeout(() => res("ok"), 5000);
//   });
