function base64ToBlobUrl(base64) {
  const cleanBase64 = base64.replace(/^data:image\/\w+;base64,/, "");

  const byteCharacters = atob(cleanBase64);

  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const blob = new Blob([new Uint8Array(byteNumbers)], { type: "image/png" });

  return URL.createObjectURL(blob);
}
