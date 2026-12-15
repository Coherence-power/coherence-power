// Sample site model and chart renderer, shared by the page and the build script.
(function (root) {
  const g = (h, c, w) => Math.exp(-((h - c) ** 2) / (2 * w * w));
  // c is flexible capacity, 0 to 1: each lever moves energy out of the 16:00 to 21:00 peak
  const proc = (h, c) => 44 + 5 * Math.sin(((h - 9) / 24) * 2 * Math.PI) + 16 * ((1 - c) * g(h, 18, 1.8) + c * g(h, 8.5, 1.8));
  const sig = (x) => 1 / (1 + Math.exp(-x));
  const peakHold = (h) => sig((h - 15.3) * 4) * sig((21.7 - h) * 4); // on just before 16:00, off just after 21:00
  const gen = (h, c) => 28 * (1 - c) * g(h, 12.5, 2.4) + c * 24 * peakHold(h);
  const store = (h, c) => c * (24 * peakHold(h) - 30 * g(h, 11, 2.2));
  const grid = (h, c) => Math.max(0, proc(h, c) - gen(h, c) - store(h, c));
  const share = (c) => { let p = 0, t = 0; for (let h = 0; h < 24; h += 0.25) { const v = grid(h, c); t += v; if (h >= 16 && h < 21) p += v; } return Math.round((p / t) * 100); };
  // billed power: the highest grid draw inside the peak window
  const peakDraw = (c) => { let x = 0; for (let h = 16; h <= 21; h += 0.25) x = Math.max(x, grid(h, c)); return x; };
  // shortcut: billed power is the sample site's peak draw mapped onto 5 MW (no flexibility) to 0.5 MW (full flexibility); swap in a real site model when there is one
  const P0 = peakDraw(0), P1 = peakDraw(1);
  const billedMW = (c) => (0.5 + (4.5 * (peakDraw(c) - P1)) / (P0 - P1)).toFixed(1) + ' MW';
  const peakOf = (f) => { let best = 0, at = 0; for (let h = 0; h <= 24; h += 0.25) { const v = f(h); if (v > best) { best = v; at = h; } } return at; };

  // Draws at the real pixel width, so the labels stay legible on a phone.
  const svg = (c, W, H) => {
    const L = 8, R = W - 8, top = 20, base = H - 34;
    const X = (h) => L + (h / 24) * (R - L);
    const Y = (v) => base - ((v + 34) / 112) * (base - top);
    const path = (f) => { let d = ''; for (let h = 0; h <= 24; h += 0.5) d += (h ? 'L' : 'M') + X(h).toFixed(1) + ' ' + Y(f(h)).toFixed(1); return d; };
    const small = W < 560;
    const ticks = (small ? [0, 12, 24] : [0, 6, 12, 18, 24]).map((h) => `<text x="${X(h).toFixed(1)}" y="${H - 10}" text-anchor="${h === 0 ? 'start' : h === 24 ? 'end' : 'middle'}">${String(h).padStart(2, '0')}:00</text>`).join('');
    const gp = peakOf((h) => gen(h, c));
    const gh = gp - 1.8, gx = X(gh), gy = Y(gen(gh, c));
    return `<rect class="peak" x="${X(16).toFixed(1)}" y="${top - 12}" width="${(X(21) - X(16)).toFixed(1)}" height="${(base - top + 12).toFixed(1)}"/>`
      + `<text class="t-peak" x="${X(18.5).toFixed(1)}" y="${(top + 4).toFixed(1)}" text-anchor="middle">Peak tariff</text>`
      + `<line class="zero" x1="${L}" y1="${Y(0).toFixed(1)}" x2="${R}" y2="${Y(0).toFixed(1)}"/>`
      + `<line class="axis" x1="${L}" y1="${base}" x2="${R}" y2="${base}"/>` + ticks
      + `<path class="s-gen" d="${path((h) => gen(h, c))}"/><path class="s-proc" d="${path((h) => proc(h, c))}"/><path class="s-store" d="${path((h) => store(h, c))}"/>`
      + `<text class="t-proc" x="${L}" y="${(Y(proc(0.5, c)) - 10).toFixed(1)}">Process load</text>`
      + `<text class="t-gen" x="${(gx - 6).toFixed(1)}" y="${(gy - 10).toFixed(1)}" text-anchor="end">On-site generation</text>`
      + `<text class="t-store" x="${X(4).toFixed(1)}" y="${(Y(0) + 17).toFixed(1)}" text-anchor="middle">Storage</text>`;
  };
  root.CP = { proc, gen, store, grid, share, billedMW, svg };
})(typeof window !== 'undefined' ? window : globalThis);
