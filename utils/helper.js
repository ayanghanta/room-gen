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
