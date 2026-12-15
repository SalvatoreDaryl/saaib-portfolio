/* Saaib portfolio - fireplace mantle ornaments & multi-page photo album (About section)
   Classic script: top-level names are shared with the other files in js/ (load order is set in index.html). */

const CABIN_MANTLE_BOX = { x: 152, y: 37, w: 72, h: 17 };

const albumState = {
  page: 0,
  hoveredCab: false,
};

/* ===== Static Backdrop Layer for About Photo Album Scene (L.about) ===== */
(() => {
  const [c, x] = mk(),
    f = (col, a, b, w = 1, h = 1) => {
      x.fillStyle = col;
      x.fillRect(a, b, w, h);
    };

  // Warm cabin wall & chimney stone backdrop
  f("#140b18", -P, -Q, LW, LH);
  f("#2b1826", 0, 0, W, 38);
  for (let y = 6; y < 36; y += 8) {
    f("#1f111c", 0, y, W, 1);
  }
  // Chimney stone center behind mantle
  f("#3c2e4a", 72, 0, 176, 36);
  for (let y = 4; y < 34; y += 8) {
    f("#281d33", 72, y, 176, 1);
    for (let i = ((y / 8) | 0) % 2 ? 8 : 22; i < 176; i += 28) {
      f("#281d33", 72 + i, y, 1, 8);
    }
  }

  // Wooden mantelpiece shelf higher up (y=32..42) so all ornaments stay visible above the centered book
  f("#4c2819", 0, 32, W, 10);
  f("#6b3d28", 0, 32, W, 2);
  f("#2e170e", 0, 40, W, 2);
  // Lower dark-wood hearth/tabletop behind the open album
  f("#1a0e19", 0, 42, W, 138);
  for (let y = 52; y < 180; y += 12) {
    f("#241421", 0, y, W, 1);
  }

  // --- Zoomed-in Mantle Ornaments centered nicely above the album (x=54..264) ---
  // 1. Snoopy-style plushie (x=56..82, y=6..32)
  f("#fff1d6", 60, 18, 14, 14); // body
  f("#fff1d6", 58, 7, 16, 11);  // head
  f("#fff1d6", 72, 10, 7, 7);   // snout
  f("#1b1038", 77, 10, 3, 3);   // nose
  f("#1b1038", 60, 10, 4, 8);   // floppy black ear
  f("#1b1038", 69, 10, 2, 2);   // eye
  f("#e8648a", 60, 18, 13, 3);  // red collar
  f("#fff1d6", 57, 28, 5, 4);   // feet
  f("#fff1d6", 70, 28, 5, 4);

  // 2. Potted sage sprout (x=88..102, y=14..32)
  f("#6b3d28", 89, 23, 12, 9);
  f("#854e35", 88, 22, 14, 2);
  f("#4f806b", 94, 15, 2, 8);
  f("#8fb8a2", 90, 17, 4, 3);
  f("#8fb8a2", 96, 15, 4, 3);

  // 3. Retro digital camera (x=108..134, y=13..32)
  f("#2a2f3d", 108, 16, 26, 16);
  f("#cfd6e0", 108, 16, 26, 4);
  f("#1b1038", 114, 13, 9, 3);  // viewfinder
  f("#1b1038", 115, 20, 10, 10); // lens ring
  f("#59d3c3", 118, 23, 4, 4);   // glass glint
  f("#fff1d6", 119, 24, 2, 2);
  f("#e8648a", 128, 18, 2, 2);   // LED

  // 4. Leather journal (x=196..224, y=12..32)
  f("#355341", 196, 12, 24, 20);
  f("#243b2d", 196, 12, 4, 20);
  f("#d8cbb8", 220, 14, 4, 16); // pages
  f("#ffd27a", 202, 18, 14, 2); // gold clasp

  // 5. Glowing brass lantern (x=234..256, y=6..32)
  f("#8f6e3a", 240, 6, 10, 3);  // handle
  f("#6b4f26", 236, 9, 18, 4);  // roof
  f("#241710", 238, 13, 14, 15);
  f("#ffd27a", 240, 15, 10, 11); // warm glass
  f("#fff2b0", 243, 18, 4, 5);   // flame
  f("#8f6e3a", 235, 28, 20, 4);  // base

  L.about = c;
})();

/* ===== Mantle Ornaments Above Fireplace Inside Cabin (called from drawIn) ===== */
function drawCabinMantle(t) {
  const b = CABIN_MANTLE_BOX;

  if (albumState.hoveredCab && cur !== "about") {
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 6);
    R("#ffd27a", b.x - 1, b.y - 1, b.w + 2, 1);
    R("#ffd27a", b.x - 1, b.y, 1, b.h);
    R("#ffd27a", b.x + b.w, b.y, 1, b.h);
    R("#ffd27a", b.x - 1, b.y + b.h, b.w + 2, 1);
    ctx.globalAlpha = 1;
  }

  // 1. Snoopy-style white & black plushie (x=155..165, y=40..52)
  R("#fff1d6", 157, 46, 6, 6); // body
  R("#fff1d6", 156, 41, 8, 5); // head
  R("#fff1d6", 163, 42, 3, 3); // snout
  R("#1b1038", 165, 42, 1, 1); // nose
  R("#1b1038", 157, 42, 2, 4); // floppy black ear
  R("#1b1038", 161, 42, 1, 1); // eye
  R("#e8648a", 157, 46, 5, 1); // red collar
  R("#fff1d6", 155, 50, 2, 2); // little feet
  R("#fff1d6", 162, 50, 2, 2);

  // 2. Tiny potted sprout (x=167..173, y=45..52)
  R("#6b3d28", 168, 48, 5, 4);
  R("#4f806b", 170, 45, 1, 3);
  R("#8fb8a2", 168, 46, 2, 1);
  R("#8fb8a2", 171, 45, 2, 1);

  // 3. Retro digital camera (x=175..186, y=44..52)
  R("#2a2f3d", 175, 45, 11, 7);
  R("#cfd6e0", 175, 45, 11, 2);
  R("#1b1038", 178, 44, 4, 1); // viewfinder hump
  R("#1b1038", 179, 47, 4, 4); // lens
  R("#59d3c3", 180, 48, 2, 2); // glass glint
  R("#e8648a", 184, 46, 1, 1); // indicator LED

  // 4. Photo album (x=188..201, y=41..52)
  R("#8f2a3a", 188, 41, 13, 11);
  R("#631b28", 188, 41, 2, 11); // spine
  R("#ffd27a", 192, 43, 7, 6);  // gold-framed cover photo
  R("#fff1d6", 193, 44, 5, 4);  // Polaroid center

  // 5. Leather journal (x=203..214, y=43..52)
  R("#355341", 203, 43, 10, 9);
  R("#d8cbb8", 212, 44, 2, 7);  // page edges
  R("#ffd27a", 205, 45, 5, 1);  // clasp/band

  // 6. Small glowing lantern / trinket (x=216..222, y=44..52)
  R("#8f6e3a", 217, 45, 5, 7);
  R("#ffd27a", 218, 47, 3, 3);
  if (!reduce) {
    disc(219, 48, 4, "#ffd27a", 0.08 + 0.03 * Math.sin(t * 5));
  }
}

/* ===== Full-Screen About Scene Backdrop (cur === "about") ===== */
function drawAboutScene(t) {
  ctx.clearRect(0, 0, W, H);
  lay(L.about, 0);
  if (!reduce) {
    const fl = Math.sin(t * 6) * 2;
    disc(245, 20, 24 + fl, "#ffd27a", 0.08);
    disc(160, 162, 95 + fl, "#ff9a4a", 0.05);
  }
}

/* ===== Pretty Pixel-Art Polaroid Illustrations for Album Pages ===== */
function drawAlbumArt(canvas, kind) {
  const w = 96;
  const h = 68;
  canvas.width = w;
  canvas.height = h;
  const x = canvas.getContext("2d");
  const px = (col, a, b, rw = 1, rh = 1) => {
    x.fillStyle = col;
    x.fillRect(a, b, rw, rh);
  };

  if (kind === "cabin") {
    // Sunset lake & cozy cabin silhouette
    px("#24123d", 0, 0, w, 18);
    px("#5a2742", 0, 18, w, 14);
    px("#b4457a", 0, 32, w, 10);
    px("#f27f5a", 0, 42, w, 8);
    // Sun
    px("#ffd27a", 38, 28, 18, 18);
    px("#fff1d6", 42, 32, 10, 10);
    // Distant mountains
    for (let i = 0; i < w; i++) {
      const mh = 8 + Math.round(Math.sin(i * 0.09) * 5 + Math.cos(i * 0.2) * 2);
      px("#2c1d45", i, 50 - mh, 1, mh);
    }
    // Lake reflection
    px("#1f2847", 0, 50, w, 18);
    for (let j = 0; j < 6; j++) {
      px("#ffd27a", 40 - j * 2, 52 + j * 2, 14 + j * 4, 1);
    }
    // Pine trees & tiny cabin on right
    px("#182421", 66, 36, 20, 14);
    px("#3a2014", 64, 34, 24, 3);
    px("#ffd27a", 73, 41, 5, 5); // warm window
    px("#1c3832", 10, 34, 8, 16);
    px("#1c3832", 20, 38, 6, 12);
  } else if (kind === "desk") {
    // Cozy creative desk with camera, journal, lamp & plant
    px("#181029", 0, 0, w, h);
    px("#2a1728", 0, 46, w, 22); // desk
    px("#4c2819", 0, 46, w, 3);
    // Desk lamp on left
    px("#8f6e3a", 12, 40, 8, 6);
    px("#8f6e3a", 15, 22, 2, 18);
    px("#ffd27a", 12, 18, 12, 6);
    px("#fff1d6", 14, 24, 8, 3);
    // Open sketchbook & pencil
    px("#fff1d6", 34, 48, 26, 12);
    px("#8fa8bd", 46, 48, 2, 12);
    px("#59d3c3", 37, 51, 7, 5);
    px("#e8648a", 50, 52, 7, 3);
    // Retro camera & potted fern on right
    px("#2a2f3d", 68, 38, 14, 8);
    px("#59d3c3", 73, 40, 4, 4);
    px("#4f806b", 84, 34, 6, 8);
    px("#6b3d28", 84, 42, 6, 4);
  } else {
    // Starry night mountain & fireflies
    px("#0b0718", 0, 0, w, 36);
    px("#191233", 0, 36, w, 16);
    px("#11192e", 0, 52, w, 16);
    // Crescent moon & stars
    px("#fff1d6", 72, 10, 8, 8);
    px("#0b0718", 75, 10, 6, 6);
    [[14, 10], [28, 16], [48, 8], [60, 20], [86, 18], [20, 26]].forEach(([sx, sy]) => {
      px("#fff1d6", sx, sy, 1, 1);
    });
    // Mountain ridge
    for (let i = 0; i < w; i++) {
      const mh = 10 + Math.round(Math.sin(i * 0.08 + 1) * 6);
      px("#1b1330", i, 52 - mh, 1, mh);
    }
    // Fireflies
    [[24, 44], [42, 38], [58, 46], [76, 40]].forEach(([fx, fy]) => {
      px("#ffd27a", fx, fy, 2, 2);
    });
  }
}

function renderAlbumUI() {
  const stage = $("#album-stage");
  if (!stage || typeof ABOUT_PAGES === "undefined" || !ABOUT_PAGES.length) return;
  const idx = (albumState.page + ABOUT_PAGES.length) % ABOUT_PAGES.length;
  albumState.page = idx;
  const pg = ABOUT_PAGES[idx];

  $("#album-page-no").textContent = pg.pageNo || `PAGE 0${idx + 1}`;
  $("#album-tag").textContent = pg.tag || "MEMORY";
  $("#album-title").textContent = pg.title || "";
  $("#album-caption").textContent = pg.caption || "";
  $("#album-heading").textContent = pg.heading || "";
  $("#album-body").textContent = pg.body || "";
  $("#album-counter").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(ABOUT_PAGES.length).padStart(2, "0")}`;

  const photoBox = $("#album-photo");
  photoBox.textContent = "";
  if (pg.image) {
    const img = document.createElement("img");
    img.src = pg.image;
    img.alt = pg.title;
    photoBox.append(img);
  } else {
    const cvArt = document.createElement("canvas");
    cvArt.className = "album-art";
    drawAlbumArt(cvArt, pg.art || "cabin");
    photoBox.append(cvArt);
  }

  const notesUl = $("#album-notes");
  notesUl.textContent = "";
  (pg.notes || []).forEach(([k, v]) => {
    const li = document.createElement("li");
    const b = document.createElement("b");
    b.textContent = k;
    const span = document.createElement("span");
    span.textContent = v;
    li.append(b, span);
    notesUl.append(li);
  });
}

function stepAlbumPage(delta) {
  if (!ABOUT_PAGES.length) return;
  albumState.page = (albumState.page + delta + ABOUT_PAGES.length) % ABOUT_PAGES.length;
  const book = $("#album-book");
  if (book && !reduce) {
    book.classList.remove("is-turning");
    void book.offsetWidth;
    book.classList.add("is-turning");
  }
  renderAlbumUI();
}

function hitTestCabinMantle(sx, sy) {
  if (Number.isNaN(sx) || Number.isNaN(sy)) return false;
  const b = CABIN_MANTLE_BOX;
  return sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h;
}

cv.addEventListener("pointermove", () => {
  if (view !== "hub" || busy || (typeof bookOpen !== "undefined" && bookOpen)) {
    albumState.hoveredCab = false;
    return;
  }
  if (cur !== "projects" && cur !== "skills" && cur !== "about" && cur !== "contact") {
    const mHit = hitTestCabinMantle(S.sx, S.sy);
    if (mHit !== albumState.hoveredCab) {
      albumState.hoveredCab = mHit;
      if (mHit) cv.style.cursor = "pointer";
      else if (
        (typeof shelfState === "undefined" || !shelfState.hoveredCab) &&
        (typeof playerState === "undefined" || !playerState.hoveredCab) &&
        (typeof phoneState === "undefined" || !phoneState.hoveredCab)
      ) {
        cv.style.cursor = "";
      }
    }
  } else {
    albumState.hoveredCab = false;
  }
});

cv.addEventListener("click", () => {
  if (view !== "hub" || busy || (typeof bookOpen !== "undefined" && bookOpen)) return;
  if (cur !== "projects" && cur !== "skills" && cur !== "about" && cur !== "contact") {
    if (hitTestCabinMantle(S.sx, S.sy)) {
      switchSectionWithIris("about");
    }
  }
});

addEventListener(
  "wheel",
  (e) => {
    if (view !== "hub" || cur !== "about" || busy) return;
    if (Math.abs(e.deltaY) < 4 && Math.abs(e.deltaX) < 4) return;
    const dir = (e.deltaY || e.deltaX) > 0 ? 1 : -1;
    stepAlbumPage(dir);
  },
  { passive: true },
);
