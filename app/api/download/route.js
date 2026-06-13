import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get("url");
  const filename = searchParams.get("name") || "room-render.jpg";

  if (!imageUrl) {
    return NextResponse.json(
      { error: "Missing image URL parameter" },
      { status: 400 },
    );
  }

  try {
    // 1. Fetch the image directly from the server side (bypasses browser CORS)
    const response = await fetch(imageUrl);

    if (!response.ok)
      throw new Error("Failed to fetch image from remote storage");

    const buffer = await response.arrayBuffer();

    // 2. Return the file bytes with headers forcing a local file save action
    return new NextResponse(Buffer.from(buffer), {
      headers: {
        "Content-Type": response.headers.get("Content-Type") || "image/jpeg",
        // The attachment directive forces a background save instead of a fresh page route
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("Server download proxy failure:", error);
    return NextResponse.json(
      { error: "Failed to download asset data stream" },
      { status: 500 },
    );
  }
}
