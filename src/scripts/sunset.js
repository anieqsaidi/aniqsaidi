export function sunset(canvas, button) {
  const g = canvas.getContext("2d");
  if (!g) return;
  let seed = 238, r = () => (seed = seed * 16807 % 2147483647) / 2147483647, rect = (x, y, w, h, col) => {
    g.fillStyle = col;
    g.fillRect(Math.floor(x), Math.floor(y), w, h);
  };
  let sky = g.createLinearGradient(0, 0, 0, 180);
  ["#131333", "#39336e", "#9a5187", "#ff856e", "#ffc381"].forEach((v, i) => sky.addColorStop(i / 4, v));
  rect(0, 0, 640, 220, sky);
  for (let i = 0; i < 190; i++) {
    let x = r() * 640, y = r() * 104;
    rect(x, y, 1, 1, "#fff5dc99");
    if (i % 22 == 0) {
      rect(x - 1, y, 3, 1, "#fff");
      rect(x, y - 1, 1, 3, "#fff");
    }
  }
  for (let i = -43; i <= 43; i++) {
    let w = Math.round(Math.sqrt(1849 - i * i));
    if (i < 8 || i % 5) rect(473 - w, 96 + i, 2 * w, 1, i < 6 ? "#fff2ad" : "#ffca84");
  }
  for (let i = 0; i < 66; i++) {
    let x = r() * 640, y = 48 + r() * 92;
    for (let j = 0; j < 6; j++) rect(x + r() * 35, y + r() * 5, Math.floor(r() * 55), 1, "#ffb19955");
  }
  for (let l = 0; l < 3; l++) for (let x = 0; x < 640; x += 9) {
    let y = 150 + l * 12 - r() * 22 + 8 * Math.sin(x / 22);
    rect(x, y, 12, 60, ["#985581", "#593d72", "#302751"][l]);
  }
  function tower(x, y, w, col) {
    rect(x, y, w, 200 - y, col);
    rect(x, y, w, 1, "#ffac91");
    for (let i = x + 2; i < x + w - 1; i += 3) for (let j = y + 3; j < 186; j += 4) if (r() < 0.42) rect(i, j, 1, 2, r() < 0.25 ? "#ffcc8a" : "#8774ad");
  }
  for (let x of [499, 538]) {
    rect(x, 23, 1, 152, "#231d41");
    rect(x, 22, 1, 2, "#fff");
    for (let i = 0; i < 8; i++) {
      let w = 2 + i;
      rect(x - w, 36 + i * 10, w * 2 + 1, 125, "#211c40");
    }
    for (let i = 0; i < 49; i++) {
      let w = Math.min(11, 1 + Math.floor(i / 4));
      rect(x - w, 36 + i * 3, w * 2 + 1, 1, "#ffb496");
      rect(x - w + 2, 37 + i * 3, w, 1, "#70568c");
    }
  }
  rect(508, 108, 22, 4, "#251f43");
  rect(508, 108, 22, 1, "#ffd693");
  rect(384, 42, 1, 135, "#231d42");
  rect(384, 41, 1, 2, "white");
  rect(382, 84, 5, 91, "#231d42");
  for (let i = 0; i < 17; i++) {
    let w = 12 - Math.floor(Math.abs(i - 6) * 0.8);
    rect(384 - w, 72 + i, 2 * w, 1, i % 4 ? "#26214b" : "#ffcb85");
  }
  for (let i = 0; i < 133; i++) {
    let w = Math.min(15, Math.floor(i / 3));
    rect(598 - w, 33 + i, w + 2, 1, "#231d44");
    rect(598 - w, 33 + i, 1, 1, "#ffd491");
    rect(597 - i % 14, 82 + i, 1, 1, "#645387");
  }
  rect(599, 14, 1, 42, "#221b42");
  for (let x = 0; x < 640; x += 14) tower(x, 133 + r() * 38, 10 + Math.floor(r() * 12), "#231d41");
  for (let x = 0; x < 640; x += 21) tower(x, 155 + r() * 25, 21, "#14132c");
  rect(0, 194, 640, 26, "#100f20");
  rect(0, 194, 640, 1, "#87f8db");
  rect(0, 197, 640, 1, "#655283");
  const bg = g.getImageData(0, 0, 640, 220);
  let a = 425, timer;
  function paint() {
    g.putImageData(bg, 0, 0);
    for (let j = 0; j < 4; j++) {
      let x = a + j * 34;
      rect(x, 184, 33, 9, "#8efcda");
      rect(x, 191, 33, 1, "#514a86");
      for (let k = 0; k < 6; k++) rect(x + 2 + 5 * k, 186, 4, 4, "#22213f");
    }
    rect(a + 135, 187, 2, 5, "#fffbd4");
  }
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  function play(enabled) {
    clearInterval(timer);
    button.textContent = enabled ? "Pause MRT" : "Run MRT \u2192";
    if (enabled) timer = setInterval(() => {
      a = a >= 640 ? -150 : a + 1;
      paint();
    }, 65);
    button.onclick = () => play(!enabled);
  }
  paint();
  play(!motion.matches);
  motion.onchange = () => play(!motion.matches);
}
