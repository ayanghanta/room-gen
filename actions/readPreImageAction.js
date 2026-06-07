"use server";
import fs from "fs/promises";
import path from "path";
export async function readPreImageAction() {
  const filePath = path.join(process.cwd(), "dev", "res.json");

  const responce = await fs.readFile(filePath, "utf8");

  return responce;
}
