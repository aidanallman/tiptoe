# Mum (brief from Fig to Tuck)
The last joke of the game. The door shuts, everything is black, a lamp clicks on: Mum, in the armchair, with the look.

**File**: `src/render/mum.js`, `createMum({ THREE, scene, quality })` returning `{ group, headPos, ready, update(dt, { t, lit }), dispose() }`.
- Built from the giant's own kit so the family likeness is the gag: same nose, same tufty hair but in rollers, same knit on the dressing gown (dusty plum or faded teal, cream collar), slippers in the giant's sock stripes.
- Sitting in a big soft armchair, facing +z, origin on the floor under the seat, same scale as the giant (seated head about 85 high). Arms folded. One slipper tapping slowly. One eyebrow higher than the other. Never angry: loving, tired, not surprised in the least.
- `t` = seconds since the lamp clicked. 0 to 0.8 perfectly still, eyes already on the camera. About 0.9 one eyebrow goes up. About 2 a slow blink. After 4 a tiny corner of a smile.
- A standard lamp stands at her side (+x, screen right), shade near head height. `lit` 0 to 1 drives a warm point light in it and the shade's own glow. Nothing else lights her.
- Under 90k triangles high, 25k low. Lazy: only loaded when Fig asks for it, during The Hills.

Fig owns the camera, the dark, the door and the timing (`src/cinema.js`), and will stand in a simple silhouette until this exists.
