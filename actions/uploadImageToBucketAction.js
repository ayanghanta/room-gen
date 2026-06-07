"use server";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

console.log(
  process.env.R2_ACCESS_KEY_ID,
  process.env.R2_SECRET_ACCESS_KEY,
  process.env.R2_ENDPOINT,
);

const s3 = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
  maxAttempts: 3,
});

// FIXME: AUTH: THERE IS NO AUTH

export async function uploadImageToBucketAction({ base64Image }) {
  if (!base64Image) return { success: false, message: "Provide the image" };

  try {
    const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");
    const imageBuffer = Buffer.from(cleanBase64, "base64");
    const fileName = `room-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}.png`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: fileName,
      Body: imageBuffer,
      ContentType: "image/png",
      ACL: "public-read",
    });

    await s3.send(command);

    const publicUrl = `https://${process.env.R2_PUBLIC_HOST}/${fileName}`;

    return { success: true, photoUrl: publicUrl };
  } catch (err) {
    // console.log(err.message);
    console.error(JSON.stringify(err, null, 2));
    console.error("FULL ERROR:", err);
    console.error("NAME:", err?.name);
    console.error("MESSAGE:", err?.message);
    console.error("STACK:", err?.stack);
    return {
      success: false,
      message: "Image upload failed — try again in a moment.",
    };
  }
}
