export function drawSkyline(panel) {
  const canvas = panel.querySelector("canvas"), c = canvas.getContext("2d");
  if (!c) return;
  const [bg, ink, dot, edge] = ["#0c151e", "#73fac5", "#cafee8", "#70b5ef"];
  const rect = (x, y, w, h, color, a = 1) => {
    c.globalAlpha = a;
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  function path(coords, col, width = 1, a = 1, fill = false) {
    c.globalAlpha = a;
    c.beginPath();
    for (let i = 0; i < coords.length; i += 2) i ? c.lineTo(coords[i], coords[i + 1]) : c.moveTo(coords[i], coords[i + 1]);
    if (fill) {
      c.fillStyle = col;
      c.fill();
    } else {
      c.strokeStyle = col;
      c.lineWidth = width;
      c.stroke();
    }
  }
  function beacon(x, y) {
    const glow = c.createRadialGradient(x, y, 0, x, y, 13);
    glow.addColorStop(0, edge);
    glow.addColorStop(1, edge + "00");
    rect(x - 13, y - 13, 26, 26, glow, 0.6);
    rect(x - 1.4, y - 1.4, 2.8, 2.8, dot);
  }
  c.scale(2, 2);
  rect(0, 0, 1e3, 270, bg);
  let seed = 426;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const haze = c.createLinearGradient(0, 55, 0, 235);
  haze.addColorStop(0, ink + "00");
  haze.addColorStop(1, ink + "38");
  rect(0, 0, 1e3, 240, haze);
  for (let x = 0; x <= 1e3; x += 40) {
    rect(x, 0, 0.7, 244, ink, 0.09);
    for (let y = 20; y < 240; y += 40) {
      rect(x - 2, y, 5, 0.9, ink, 0.27);
      rect(x, y - 2, 0.9, 5, ink, 0.27);
    }
  }
  for (let y = 20; y < 240; y += 40) rect(0, y, 1e3, 0.6, ink, 0.09);
  for (let i = 0; i < 160; i++) rect(random() * 1e3, random() * 210, 1.4, 1.4, dot, random() * 0.58);
  function block(x, y, w, a) {
    rect(x, y, w, 250 - y, bg);
    rect(x, y, w, 250 - y, ink, 0.11 * a);
    rect(x, y, w, 1, ink, a);
    rect(x, y, 1, 250 - y, ink, a * 0.6);
    rect(x + w * 0.68, y, w * 0.32, 250 - y, bg, 0.6);
    for (let j = y + 5; j < 235; j += 5) for (let i = x + 3; i < x + w - 3; i += 5) rect(i, j, 2.6, 1.8, random() < 0.16 ? edge : ink, a * (random() < 0.3 ? 0.92 : 0.18));
  }
  for (let layer = 0; layer < 2; layer++) for (let x = -10; x < 1e3; ) {
    const w = 13 + Math.floor(random() * 34), y = Math.floor(211 - random() * (80 - layer * 27));
    block(x, y, w, 0.33 + layer * 0.18);
    x += w + random() * 4;
  }
  // Merdeka 118 and its faceted facade
  path([198, 236, 198, 97, 222, 55, 241, 99, 234, 236], bg, 1, 1, true);
  path([198, 236, 198, 97, 222, 55, 241, 99, 234, 236, 198, 97, 239, 151, 222, 55, 222, 12], ink, 1.6);
  path([222, 55, 204, 159, 237, 190, 198, 236], edge, 1, 0.86);
  for (let j = 0; j < 10; j++) path([200 + j * 4, 96 - Math.min(j, 9 - j) * 7, 201 + j * 3.5, 229], ink, 0.65, 0.48);
  beacon(222, 12);
  // Menara Kuala Lumpur
  rect(395, 101, 10, 132, bg);
  rect(397, 100, 3, 130, ink, 0.84);
  rect(402, 98, 2, 132, ink, 0.45);
  rect(399, 38, 2, 55, ink);
  beacon(400, 38);
  for (let j = 0; j < 17; j++) {
    let w = [3, 4, 6, 9, 13, 16, 20, 21, 20, 19, 18, 17, 16, 13, 10, 8, 6][j];
    rect(400 - w, 66 + j * 2.6, w * 2, 2, j % 3 === 1 ? dot : ink, 0.84);
  }
  // Petronas towers
  for (const x of [597, 665]) {
    rect(x - 0.8, 22, 1.6, 30, ink);
    beacon(x, 22);
    for (let y = 38; y < 234; y += 3) {
      let w = Math.min(23, Math.floor((y - 38) / 4) + 2, 6 + Math.floor((y - 38) / 30) * 3);
      rect(x - w, y, 2 * w, 3, bg);
      rect(x - w, y, 2 * w, 1.3, ink, 0.82);
      for (let k of [-0.94, -0.62, -0.22, 0.15, 0.57, 0.91]) rect(x + k * w, y, 1.3, 3, dot, k < 0 ? 0.72 : 0.39);
      rect(x - w * 0.54, y, w * 0.42, 2, ink, 0.72);
      if (y % 12 === 2) rect(x - w - 1, y, 2 * w + 2, 1.4, dot, 0.84);
    }
  }
  rect(611, 132, 39, 7, ink);
  rect(611, 135, 39, 2, bg);
  path([613, 164, 626, 139, 637, 139, 649, 164], dot, 1.7);
  block(809, 104, 38, 0.85);
  rect(811, 81, 34, 23, bg);
  for (let y = 81; y < 104; y += 3) rect(811, y, 34, 1, edge, 0.85);
  for (let x = 811; x <= 845; x += 4) rect(x, 81, 1, 23, ink, 0.65);
  for (let x = -8; x < 1e3; ) {
    const w = 16 + Math.floor(random() * 34);
    block(x, Math.floor(224 - random() * 44), w, 0.72);
    x += w + 2;
  }
  rect(0, 237, 1e3, 33, bg);
  for (let x = 6; x < 1e3; x += 51) {
    rect(x, 242, 5, 29, ink, 0.36);
    path([x - 8, 243, x + 2, 252, x + 13, 243], ink, 2, 0.45);
  }
  rect(0, 237, 1e3, 2, ink);
  rect(0, 241, 1e3, 2, edge, 0.5);
  for (let x = 0; x < 1e3; x += 4) rect(x, 268 - random() * 7, 3, 10, ink, 0.25);
  const still = c.getImageData(0, 414, 2e3, 80);
  function train(x) {
    c.putImageData(still, 0, 414);
    for (let k = 0; k < 4; k++) {
      const u = x + 49 * k;
      rect(u, 220, 47, 15, dot);
      rect(u, 222, 47, 9, bg);
      rect(u, 232, 47, 2, edge);
      for (let j = 0; j < 6; j++) rect(u + 2 + j * 7.5, 223, 5.5, 6, ink, 0.96);
      for (let j of [7, 37]) rect(u + j, 235, 5, 2, edge);
    }
    path([x + 193, 220, x + 202, 226, x + 205, 235, x + 193, 235], dot, 1, 1, true);
    rect(x + 194, 225, 6, 5, bg);
    beacon(x + 205, 233);
  }
  train(255);
  const run = panel.querySelector("button");
  if (!run) return;
  run.onclick = () => {
    if (run.disabled) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      train(run.dataset.side ? 255 : 550);
      run.dataset.side = run.dataset.side ? "" : "1";
      return;
    }
    run.disabled = true;
    run.textContent = "MRT in transit";
    let start = performance.now();
    function frame(now) {
      if (!panel.isConnected) return;
      let t = Math.min(1, (now - start) / 7800);
      train((465 + 1210 * (t * t * (3 - 2 * t))) % 1210 - 210);
      if (t < 1) requestAnimationFrame(frame);
      else {
        run.disabled = false;
        run.textContent = "Run MRT \u2192";
      }
    }
    requestAnimationFrame(frame);
  };
}
