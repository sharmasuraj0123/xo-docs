// The made-up pictures the made-up projects contain, drawn as small web pages.
const page = (body, css = "") => `<!doctype html><style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:750px;font:20px/1.5 Georgia,serif;background:#fbf6ee;color:#3b2413;overflow:hidden}
header{display:flex;justify-content:space-between;align-items:center;padding:28px 56px}header b{font-size:30px}nav{display:flex;gap:32px;font-size:18px}
h1{font-size:60px;line-height:1.1;font-weight:600}.btn{display:inline-block;background:#8a4b1f;color:#fff;border-radius:8px;padding:12px 26px;margin-top:26px}
.loaf{border-radius:50%/60% 60% 42% 42%;background:radial-gradient(circle at 40% 28%,#e8b069,#b8702f 58%,#7d4318);position:relative;box-shadow:0 18px 26px #3b241340}
.loaf i{position:absolute;top:16%;width:7%;height:46%;background:#fbe6c4;border-radius:50%;transform:rotate(24deg);opacity:.85}
${css}</style>${body}`;
const loaf = (w, h) =>
  `<div class="loaf" style="width:${w}px;height:${h}px"><i style="left:24%"></i><i style="left:46%"></i><i style="left:68%"></i></div>`;
const top =
  "<header><b>Juniper Bakery</b><nav><span>Menu</span><span>Hours</span><span>Order</span></nav></header>";

const home = page(
  `${top}<main><div><h1>Bread, baked this morning</h1><p style="margin-top:20px">Sourdough, rye and seeded loaves.</p><span class="btn">Order bread</span></div><div class="hero">${loaf(420, 250)}</div></main>
<section>${["Sourdough", "Rye", "Seeded"].map((n) => `<div>${loaf(150, 86)}<b>${n}</b></div>`).join("")}</section>`,
  "main{display:flex;gap:40px;padding:26px 56px;align-items:center}main>div:first-child{width:540px}.hero{background:#f1dfc3;border-radius:24px;padding:50px;flex:1;display:grid;place-items:center}section{display:flex;gap:24px;padding:26px 56px}section>div{flex:1;background:#fff;border-radius:16px;padding:22px;display:flex;gap:22px;align-items:center}",
);

const order = page(
  `${top}<main><h1>Order bread</h1><div class="cols"><div>${[
    ["Sourdough", 2],
    ["Rye", 1],
    ["Seeded", 0],
  ]
    .map(
      ([n, c]) =>
        `<div class="row">${loaf(90, 52)}<b>${n}</b><span>${c}</span></div>`,
    )
    .join("")}</div>
<div><b>Pick-up day</b><p class="days"><span class="on">Wed 9</span><span>Thu 10</span><span>Fri 11</span><span>Sat 12</span></p><b>Time</b><p class="days"><span>8:00</span><span class="on">9:30</span><span>12:00</span><span>17:30</span></p><span class="btn">Place the order</span></div></div></main>`,
  "main{padding:10px 56px}h1{font-size:46px;margin-bottom:26px}.cols{display:grid;grid-template-columns:1fr 1fr;gap:40px}.row{display:flex;align-items:center;gap:24px;background:#fff;border-radius:14px;padding:20px 24px;margin-bottom:16px}.row span{margin-left:auto;border:1px solid #d9c3a4;border-radius:8px;padding:4px 20px}.days{display:flex;gap:12px;margin:12px 0 26px}.days span{background:#fff;border:1px solid #d9c3a4;border-radius:10px;padding:12px 18px}.days .on{background:#3b2413;color:#fff}",
);

const HIGH = [3.9, 4.1, 4.3, 4.4, 4.4, 4.2, 4.0],
  LOW = [0.6, 0.5, 0.4, 0.4, 0.5, 0.6, 0.8];
const y = (m) => 560 - m * 100;
const points = HIGH.flatMap((h, i) => [
  [90 + i * 150, y(h)],
  [165 + i * 150, y(LOW[i])],
]);
const curve = points
  .map(([px, py], i) =>
    i
      ? `C${px - 38},${points[i - 1][1]} ${px - 38},${py} ${px},${py}`
      : `M${px},${py}`,
  )
  .join(" ");
const chart = `<!doctype html><style>*{margin:0}body{width:1200px;height:750px;background:#fff;font:20px/1.4 Helvetica,Arial,sans-serif;color:#1d3b53}h1{font-size:32px;padding:36px 60px 0}p{padding:4px 60px 0;color:#54707f}</style>
<h1>Tides this week</h1><p>Height in metres, 7 to 13 December</p><svg width="1200" height="620" viewBox="0 0 1200 620" font-size="18" fill="#54707f">
${[0, 1, 2, 3, 4].map((m) => `<path d="M60 ${y(m)}H1160" stroke="#dbe6ec"/><text x="28" y="${y(m) + 6}">${m}</text>`).join("")}
<path d="${curve}" fill="none" stroke="#1577a8" stroke-width="5"/>${HIGH.map((h, i) => `<circle cx="${90 + i * 150}" cy="${y(h)}" r="7" fill="#1577a8"/><text x="${72 + i * 150}" y="${y(h) - 18}">${h}</text><text x="${72 + i * 150}" y="596">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</text>`).join("")}</svg>`;

export async function pictures(browser) {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 750 } });
  const out = {};
  for (const [name, html] of [
    ["home-page", home],
    ["order-page", order],
    ["weekly-chart", chart],
    [
      "sourdough",
      page(
        `<div style="height:750px;display:grid;place-items:center;background:#f1dfc3">${loaf(760, 440)}</div>`,
      ),
    ],
  ]) {
    await tab.setContent(html);
    out[name] = await tab.screenshot();
  }
  await tab.close();
  return out;
}
