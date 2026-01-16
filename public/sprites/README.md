# Sprite Assets

This folder contains pixel art sprite sheets and individual sprite images for Bob.The.Buildas.

## Required Assets (to be added by user)

### Bob Sprite Sheet
- **Filename:** `bob-sheet.png`
- **Dimensions:** 64x64 pixels per frame
- **Layout:** Grid sheet (recommended) or horizontal strip
- **Frames:** Hammering animation sequence

### Block Sprites
- **Filenames:**
  - `block-intact.png` - Undamaged block
  - `block-cracked.png` - Partially damaged block
  - `block-broken.png` - Fully broken block (debris)
- **Dimensions:** 64x64 pixels each
- **Format:** PNG with transparency

## Notes
- All sprites must use **integer-only scaling** (2x, 3x, 4x) to maintain pixel-crisp rendering
- Apply `image-rendering: pixelated` CSS for crisp edges
- Use transparent backgrounds where appropriate
- Keep file sizes small for fast loading
