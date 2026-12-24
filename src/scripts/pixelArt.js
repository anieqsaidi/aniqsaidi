function graphic(w, h, body, cls = "") {
  return '<svg aria-hidden="true" class="' + cls + '" viewBox="0 0 ' + w + " " + h + '" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
}
const ink = "#14122b", mint = "#85ffcf", honey = "#ffbf7c", rose = "#f47688", violet = "#a392e3", paper = "#fff1cf";
function box(x, y, w, h, c) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>';
}
export function sprite(kind, i = 0) {
  let s = "", a = [mint, honey, violet, rose][i % 4], r = (...v) => s += box(...v);
  if (kind == "cup") {
    a = i == 8 ? "#e98e59" : [4, 5].includes(i) ? "#adcae7" : "#ffc060";
    r(2, 4, 16, 6, a);
    r(3, 5, 14, 4, ink);
    r(5, 2, 10, 9, a);
    r(6, 11, 8, 2, a);
    r(9, 13, 2, 3, a);
    r(6, 16, 8, 1, a);
    r(5, 17, 10, 2, "#966086");
    r(6, 3, 1, 7, paper);
    r(8, 6, 5, 1, paper);
    r(10, 4, 1, 5, paper);
  } else if (kind == "badge") {
    r(5, 10, 4, 9, rose);
    r(11, 10, 4, 9, violet);
    r(3, 4, 14, 9, a);
    r(5, 2, 10, 13, a);
    r(5, 5, 10, 7, ink);
    r(6, 4, 8, 9, ink);
    for (let n = 0; n < 3; n++) {
      r(7 + n, 8 + n, 2, 2, paper);
      r(9 + n, 10 - n, 2, 2, paper);
    }
    r(12, 7, 2, 2, paper);
  } else {
    r(1, 3, 18, 15, a);
    r(2, 6, 16, 11, ink);
    r(3, 4, 2, 1, ink);
    if ([0, 7].includes(i)) {
      r(8, 7, 4, 9, a);
      r(5, 10, 10, 3, a);
    } else if ([2, 5, 8].includes(i)) {
      for (let j = 0; j < 3; j++) r(4 + j * 4, 12 - j * 2, 3, 4 + j * 2, a);
    } else {
      for (let j = 0; j < 3; j++) {
        r(4, 8 + j * 3, 2, 1, honey);
        r(7, 8 + j * 3, 8 - j, 1, a);
      }
    }
  }
  return graphic(20, 20, s, "icon");
}
export function scene(k) {
  let s = "", r = (...v) => s += box(...v), seed = 72, rand = () => (seed = seed * 16807 % 2147483647) / 2147483647, I = ink, B = "#302455", V = "#655490", L = violet, A = honey, M = mint, P = rose, W = paper;
  for (let j = 0; j < 60; j++) r(0, j, 240, 1, "hsl(" + (252 + j * 1.8) + " 40% " + (18 + j * 0.7) + "%)");
  for (let j = 0; j < 68; j++) r(Math.floor(rand() * 240), Math.floor(rand() * 37), 1, 1, W);
  for (let j = -10; j <= 10; j++) {
    let u = Math.round(Math.sqrt(100 - j * j));
    r(184 - u, 22 + j, u * 2, 1, j < 3 ? W : A);
  }
  for (let j = 0; j < 240; j += 7) {
    let y = 30 + Math.floor(rand() * 20);
    r(j, y, 8, 60 - y, B);
    for (let n = 0; n < 8; n++) r(j + Math.floor(rand() * 3) * 2, y + 2 + Math.floor(rand() * 6) * 3, 1, 1, n % 2 ? A : L);
  }
  function desk() {
    r(0, 49, 240, 11, I);
    r(0, 49, 240, 2, V);
    r(0, 49, 240, 1, P);
  }
  function display(x, y, w) {
    r(x + w / 2 - 3, y + 25, 6, 8, V);
    r(x + 4, y + 31, w - 8, 2, L);
    r(x, y, w, 27, L);
    r(x + 1, y + 1, w - 2, 26, V);
    r(x + 3, y + 3, w - 6, 21, I);
    for (let j = 0; j < 6; j++) {
      r(x + 5, y + 5 + j * 3, 2, 1, P);
      r(x + 9 + j % 3 * 2, y + 5 + j * 3, Math.floor(rand() * (w - 20)) + 4, 1, j % 2 ? M : A);
    }
    r(x + w - 6, y + 25, 2, 1, M);
  }
  function mug(x) {
    r(x + 8, 41, 5, 6, A);
    r(x + 9, 42, 3, 4, I);
    r(x, 40, 10, 9, P);
    r(x, 40, 10, 1, W);
    r(x + 1, 41, 2, 7, A);
    r(x + 4, 36, 1, 3, W);
    r(x + 5, 33, 1, 3, W);
  }
  if (["about", "projects", "archives", "help"].includes(k)) {
    for (let x of [72, 126, 179, 230]) r(x, 0, 3, 49, I);
    r(0, 11, 240, 2, I);
    desk();
    if (k == "archives") {
      for (let i = 0; i < 5; i++) {
        r(99 + i, 44 - i * 2, 36, 2, i % 2 ? L : W);
      }
      r(147, 15, 32, 26, W);
      r(150, 17, 26, 4, I);
      for (let i = 0; i < 7; i++) r(150, 23 + i * 2, 22, 1, V);
      r(142, 33, 42, 14, B);
      r(139, 44, 48, 5, P);
      for (let j = 0; j < 10; j++) r(144 + j * 4, 41, 3, 2, W);
      mug(199);
    } else {
      display(131, 16, 44);
      if (k == "projects") {
        display(88, 16, 40);
        display(178, 16, 40);
      } else {
        mug(185);
        r(103, 39, 14, 10, P);
        for (let i = 0; i < 9; i++) {
          r(109 - i, 35 - i, 2, 4, M);
          r(110 + i, 36 - i, 2, 4, "#56b69f");
          r(109, 25 + i * 2, 2, 3, M);
        }
      }
      r(133, 52, 38, 5, V);
      for (let j = 0; j < 11; j++) r(135 + j * 3, 53, 2, 2, W);
    }
  } else if (k == "certifications" || k == "awards") {
    for (let x of [67, 120, 173, 226]) r(x, 0, 3, 60, I);
    for (let y of [27, 54]) {
      r(0, y, 240, 6, I);
      r(0, y, 240, 1, A);
      for (let x of [74, 127, 180]) {
        r(x - 4, y - 23, 50, 23, B);
        if (k == "awards") {
          let c = [A, L, P][(x + y) % 3];
          r(x + 10, y - 18, 20, 8, c);
          r(x + 11, y - 17, 18, 6, B);
          r(x + 14, y - 20, 12, 13, c);
          r(x + 15, y - 19, 2, 10, W);
          r(x + 18, y - 7, 4, 5, c);
          r(x + 12, y - 3, 16, 3, c);
          r(x + 18, y - 15, 4, 1, W);
        } else for (let j = 0; j < 10; j++) {
          let h = 10 + Math.floor(rand() * 12);
          r(x + j * 4, y - h, 3, h, [L, M, A, P][j % 4]);
          r(x + j * 4, y - h + 2, 3, 1, I);
          r(x + j * 4, y - 3, 3, 1, I);
        }
      }
    }
  } else if (k == "leadership") {
    r(70, 34, 164, 23, V);
    r(70, 32, 164, 2, W);
    for (let j = 0; j < 20; j++) r(73 + j * 8, 37, 5, 13, j % 3 ? B : A);
    for (let j = 0; j < 12; j++) r(152 - j * 2, 17 + j, 4 + j * 4, 1, W);
    r(130, 29, 48, 28, B);
    for (let j = 0; j < 5; j++) r(132 + j * 10, 30, 4, 26, W);
    r(153, 6, 1, 13, W);
    r(154, 6, 10, 6, P);
    r(154, 8, 10, 1, W);
    r(154, 10, 10, 1, W);
    r(0, 56, 240, 4, I);
    for (let x of [84, 107, 202, 221]) {
      r(x, 38, 2, 20, I);
      r(x - 6, 32, 14, 12, "#26616c");
      r(x - 4, 29, 10, 10, "#459886");
      r(x - 5, 34, 5, 2, M);
    }
  } else {
    r(0, 49, 240, 11, I);
    r(0, 48, 240, 1, M);
    for (let x of [75, 129, 183, 237]) {
      r(x, 0, 1, 49, I);
      r(x - 3, 7, 7, 2, W);
    }
    r(0, 5, 240, 2, I);
    for (let x of [75, 111, 147, 183]) {
      r(x, 34, 35, 14, W);
      r(x, 45, 35, 2, P);
      for (let j = 0; j < 6; j++) r(x + 2 + j * 5, 36, 4, 7, B);
      r(x + 12, 36, 9, 12, I);
      r(x + 13, 37, 7, 7, M);
    }
    r(218, 38, 3, 9, W);
    r(220, 42, 2, 2, A);
  }
  return graphic(240, 60, s).replace("<svg ", '<svg preserveAspectRatio="none" ');
}
