"use server";
import fs from "fs/promises";
import path from "path";
export async function readPreImageAction() {
  const filePath = path.join(process.cwd(), "dev", "img.txt");

  const image64 = await fs.readFile(filePath, "utf8");

  return {
    success: true,
    image64,
  };
}
