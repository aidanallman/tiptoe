// The town sits in a bowl. Flat where the giant walks, climbing on both sides and behind, so every view has layers.
export function makeGround(map) {
  const sm = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  const wet = (x, z) => { let d = 1e9; for (const w of map.water) for (let i = 1; i < w.pts.length; i++) { const [ax, az] = w.pts[i - 1], [bx, bz] = w.pts[i], dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t) - w.w / 2); } return d; };
  return function groundY(x, z) {
    const a = Math.abs(x); if (a < 84 && z > -30 && z < map.length + 60) return 0;
    const roll = 0.5 + 0.5 * Math.sin(z * 0.011 + Math.sign(x) * 1.7 + x * 0.004), roll2 = Math.sin(x * 0.021 + z * 0.017) * Math.sin(z * 0.029 - x * 0.013);
    let y = sm(84, 270, a) * (13 + 17 * roll + (z > 760 ? 9 : 0)) + sm(100, 220, a) * roll2 * 4 + sm(270, 520, a) * (34 + 34 * roll);
    y += sm(-30, -330, z) * (24 + 6 * roll2) * (1 - 0.35 * sm(90, 270, a)) + sm(-280, -520, z) * 34;
    y += sm(map.length + 180, map.length + 460, z) * 40;
    return y * sm(5, 70, wet(x, z)) ;
  };
}
