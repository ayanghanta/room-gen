import { v4 as uuidv4 } from "uuid";

export function base64ToBlobUrl(base64) {
  const byteCharacters = atob(base64);
  const byteArrays = [];

  for (let i = 0; i < byteCharacters.length; i++) {
    byteArrays.push(byteCharacters.charCodeAt(i));
  }

  const blob = new Blob([new Uint8Array(byteArrays)], {
    type: "image/png",
  });

  return URL.createObjectURL(blob);
}

export function generateDesignSet({ baseImage, image, customPromt }) {
  return {
    baseImage,
    setId: uuidv4(),
    image,
    customPromt: customPromt || "",
  };
}
