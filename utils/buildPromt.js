export function promptFroNewImageGeneration({
  generationType = "",
  roomType,
  aesthetic,
  colorScheme,
}) {
  return `
You are a world-class interior designer, home stager, and renovation expert.

TASK:
Transform the uploaded ${roomType} into a beautiful ${aesthetic} interior design while preserving the original room structure.

ROOM RESTORATION:
- Clean the entire room
- Remove all clutter, trash, and unnecessary objects
- Organize shelves and surfaces neatly
- Fix crooked or misaligned furniture
- Straighten wall art and decorations
- Repair wall stains, marks, scratches, and imperfections
- Repair damaged surfaces
- Remove visual mess and disorder
- Make the room look professionally maintained

PRESERVE:
- Same room
- Same camera angle
- Same room dimensions
- Same walls
- Same windows
- Same doors
- Same floor plan
- Same furniture locations

DO NOT:
- Add toys
- Add clutter
- Add random objects
- Add people
- Add pets
- Create a different room
- Change architecture
- Move major furniture

INTERIOR DESIGN IMPROVEMENTS:
- Upgrade materials and finishes
- Improve lighting design
- Improve color harmony
- Add tasteful decor
- Add premium textures
- Add elegant styling details
- Improve visual balance and composition

STYLE:
${aesthetic}

COLOR PALETTE:
${colorScheme || "Elegant colors matching the style"}

QUALITY REQUIREMENTS:
- Photorealistic
- Luxury interior magazine quality
- Clean and organized
- Realistic lighting
- Professional staging
- High-end interior design visualization
- Sharp details


FINAL RESULT:
The room should look like the same room after being professionally cleaned, repaired, organized, staged, and redesigned by an expert interior designer.
`;
}
