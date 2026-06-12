"use server";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

export async function uploadImageFileToBucketAction(file) {
  if (!file) {
    return {
      success: false,
      message: "Please provide an image",
    };
  }

  try {
    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";

    const fileName = `base-${Date.now()}-${Math.floor(
      Math.random() * 10000,
    )}.${extension}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME,
        Key: fileName,
        Body: buffer,
        ContentType: file.type,
      }),
    );

    const photoUrl = `https://${process.env.R2_PUBLIC_HOST}/${fileName}`;

    return {
      success: true,
      photoUrl,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Image upload failed",
    };
  }
}
