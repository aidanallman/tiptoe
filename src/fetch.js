// A file that never arrives must not stop the night. Gives up on a silent line, tries three times, then throws.
const wait = ms => new Promise(ok => setTimeout(ok, ms));
async function once(url, stall) {
  const stop = new AbortController(); let timer;
  const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), stall); };   // every byte that lands buys more time
  try {
    alive(); const r = await fetch(url, { signal: stop.signal }); if (!r.ok) throw new Error(r.status + ' ' + url);
    const parts = [], reader = r.body.getReader();
    for (;;) { alive(); const { done, value } = await reader.read(); if (done) break; parts.push(value); }
    return await new Blob(parts).arrayBuffer();
  } finally { clearTimeout(timer); }
}
export async function get(url, { stall = 6000, tries = 3 } = {}) {
  for (let n = 1; ; n++) {
    try { const u = new URL(url, document.baseURI); if (n > 1) u.searchParams.set('try', n + '-' + Date.now().toString(36)); return await once(u.href, stall); }
    catch (e) { if (n >= tries) throw e; await wait(500 * n); }
  }
}
