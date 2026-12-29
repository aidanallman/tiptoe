// Test sheets come with magenta gaps between their pictures, and on a wall that looks like a broken image. This measures how much of a picture is magenta; the page and the build both leave out anything over the limit.
export const LIMIT = .0004;
export function magenta(d, step) { let n = 0, k = 0; for (let i = 0; i + 2 < d.length; i += step) { const r = d[i], g = d[i + 1], b = d[i + 2]; n++; if (r > 140 && b > 140 && g < 100 && Math.abs(r - b) < 60 && Math.min(r, b) - g > 70) k++; } return n ? k / n : 0; }
