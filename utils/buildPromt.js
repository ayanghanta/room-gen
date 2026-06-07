export function promptFroNewImageGeneration({
  generationType = "",
  roomType,
  aesthetic,
  colorScheme,
  resolution,
}) {
  return `
You are an expert AI interior designer.

INPUT:
- Room Type: ${roomType}
- Style: ${aesthetic}
- Color Scheme: ${colorScheme || "Auto (match style)"}
- Target Resolution: ${resolution || "1280x720"}

TASK:
Redesign the uploaded room image.

STRICT RULES:
- Preserve original room structure and camera angle EXACTLY
- Keep furniture placement as much as possible
- Only enhance, not completely replace
- Maintain realism and correct proportions

DESIGN:
- Apply ${aesthetic} style
- Use ${colorScheme || "matching colors"}
- Improve lighting and textures

OUTPUT:
- Generate a photorealistic redesigned image
- Resolution: ${resolution || "1280x720"}
- High detail, sharp, realistic
- No distortion, no surreal elements
`;
}
