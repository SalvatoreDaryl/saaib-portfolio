/* Saaib portfolio - cabin vinyl player & full-screen skills turntable scene
   Classic script: top-level names are shared with the other files in js/ (load order is set in index.html). */

const playerState = {
  disc: 0,       // currently inserted disc (0..SKILL_DISCS.length-1)
  track: 0,      // highlighted skill track on the current disc
  hoveredCab: false,
  hoveredDisc: -1,
  spin: 0,
  arm: 1,        // 0 = parked, 1 = on record
  insertAnim: 1, // 0..1 drop-in animation when switching discs
};

const CABIN_PLAYER_BOX = { x: 82, y: 106, w: 46, h: 28 };
const CRATE_DISC_RECTS = SKILL_DISCS.map((_, i) => ({
  x: 34 + i * 42,
  y: 136,
  w: 36,
  h: 28,
}));

/* ===== Static Full-Screen Vinyl Player Room Layer (L.player) ===== */
(() => {
  const [c, x] = mk(),
    f = (col, a, b, w = 1, h = 1) => {
      x.fillStyle = col;
      x.fillRect(a, b, w, h);
    };

  // Deep atmospheric plum/indigo backdrop
  f("#0b0714", -P, -Q, LW, LH);
  f("#140d24", 16, 12, 288, 156);

  // Subtle wooden wall paneling behind the turntable
  for (let y = 18; y < 126; y += 12) {
    f("#1b122e", 16, y, 288, 1);
  }

  // Wooden credenza / table surface for the turntable
  f("#2e170e", 22, 124, 146, 44);
  f("#4c2819", 22, 124, 146, 5);
  f("#6b3d28", 22, 124, 146, 1);

  // Turntable wooden plinth (x=34..156, y=38..124)
  f("#24120c", 32, 36, 126, 90);
  f("#4a2618", 34, 38, 122, 86);
  f("#6b3d28", 34, 38, 122, 2);
  f("#2e170e", 34, 122, 122, 2);

  // Brushed metal platter recess
  disc(86, 81, 37, "#1b1426", 1, x);
  disc(86, 81, 35, "#2b243d", 1, x);

  // Turntable knobs & pitch slider on right side of plinth
  f("#1b1038", 136, 102, 12, 12);
  f("#ffd27a", 140, 106, 4, 4);
  f("#1b1038", 138, 84, 8, 12);
  f("#59d3c3", 140, 88, 4, 2);

  // Tonearm base pivot (top-right of plinth)
  f("#2b243d", 132, 46, 14, 14);
  f("#8fa8bd", 135, 49, 8, 8);

  // Wooden vinyl crate frame at bottom-left (x=28..162, y=144..168)
  f("#2a140f", 28, 148, 134, 20);
  f("#4a2618", 30, 150, 130, 16);
  f("#6b3d28", 30, 150, 130, 1);

  L.player = c;
})();

/* ===== Small Vinyl Player Below Window Inside Cabin (called from drawIn) ===== */
function drawCabinPlayer(t) {
  const { x, y } = CABIN_PLAYER_BOX;

  // Hover glow if pointer is over the cabin vinyl player
  if (playerState.hoveredCab && cur !== "skills") {
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 6);
    R("#ffd27a", x - 1, y + 6, 48, 22);
    ctx.globalAlpha = 1;
  }

  // Small wooden stand below window
  R("#2a140f", x + 2, y + 18, 3, 9);
  R("#2a140f", x + 41, y + 18, 3, 9);
  R("#3a2014", x, y + 16, 46, 4);
  R("#6b3d28", x, y + 16, 46, 1);

  // Turntable box
  R("#24120c", x + 5, y + 9, 36, 7);
  R("#58301f", x + 6, y + 10, 34, 5);

  // Spinning miniature vinyl record on top
  const d = SKILL_DISCS[playerState.disc] || SKILL_DISCS[0];
  R("#140e24", x + 10, y + 8, 20, 2);
  R(d.color, x + 17, y + 8, 6, 1);
  // Tonearm
  R("#cfd6e0", x + 33, y + 8, 2, 3);
  R("#cfd6e0", x + 28, y + 9, 5, 1);

  // Subtle floating musical note above player
  if (!reduce) {
    const bob = Math.round(Math.sin(t * 3.5) * 1);
    const noteY = y + 1 + bob;
    ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 4);
    R(d.color, x + 22, noteY, 2, 1);
    R(d.color, x + 22, noteY, 1, 4);
    R(d.color, x + 20, noteY + 3, 2, 2);
    ctx.globalAlpha = 1;
  }
}

const PLAYER_NOTES = Array.from({ length: 6 }, (_, i) => ({
  x: 56 + i * 16,
  p: i * 1.1,
}));

/* ===== Full-Screen Skills Vinyl Player Scene (cur === "skills") ===== */
function drawPlayerScene(t, dt) {
  ctx.clearRect(0, 0, W, H);
  lay(L.player, 0);

  const d = SKILL_DISCS[playerState.disc] || SKILL_DISCS[0];
  if (!reduce) {
    playerState.spin += (dt || 0.016) * 2.8;
    playerState.insertAnim += (1 - playerState.insertAnim) * Math.min(1, (dt || 0.016) * 10);
    playerState.arm += (1 - playerState.arm) * Math.min(1, (dt || 0.016) * 8);
  } else {
    playerState.insertAnim = 1;
    playerState.arm = 1;
  }

  // Soft colored ambient glow behind platter matching the inserted disc
  disc(86, 81, 48, d.color, 0.06);

  // Drop-in offset when switching discs
  const dropY = Math.round((1 - playerState.insertAnim) * 18);
  const cx = 86;
  const cy = 81 - dropY;

  // Vinyl record body
  disc(cx, cy, 32, "#120e1c", 1);
  disc(cx, cy, 29, "#1c162b", 1);
  disc(cx, cy, 22, "#140f21", 1);

  // Rotating groove sheen
  const a = playerState.spin;
  for (let k = 0; k < 2; k++) {
    const ang = a + k * Math.PI;
    const gx = cx + Math.round(Math.cos(ang) * 20);
    const gy = cy + Math.round(Math.sin(ang) * 20);
    R("#524570", gx, gy, 3, 2);
    const gx2 = cx + Math.round(Math.cos(ang + 0.35) * 14);
    const gy2 = cy + Math.round(Math.sin(ang + 0.35) * 14);
    R("#3b3054", gx2, gy2, 2, 2);
  }

  // Colored center label & spindle
  disc(cx, cy, 10, d.color, 1);
  disc(cx, cy, 7, d.shade, 1);
  R("#fff1d6", cx - 1, cy - 1, 3, 3);
  R("#1b1038", cx, cy, 1, 1);

  // Pivoting tonearm from (139, 53) to record groove
  const armAngle = playerState.arm * 0.42;
  const tx = 139 - Math.round(Math.sin(armAngle) * 26);
  const ty = 53 + Math.round(Math.cos(armAngle) * 34);
  for (let s = 0; s <= 12; s++) {
    const px = Math.round(139 + ((tx - 139) * s) / 12);
    const py = Math.round(53 + ((ty - 53) * s) / 12);
    R("#cfd6e0", px, py, 2, 2);
  }
  R("#ffd27a", tx - 1, ty, 4, 4);

  // 3 Disc Sleeves in the wooden crate below (x=34..148, y=136..164)
  SKILL_DISCS.forEach((discItem, i) => {
    const r = CRATE_DISC_RECTS[i];
    const isSel = playerState.disc === i;
    const isHov = playerState.hoveredDisc === i;
    const lift = isSel ? 5 : isHov ? 3 : 0;
    const ry = r.y - lift;

    // Sleeve & peeking vinyl disc edge
    R("#120e1c", r.x + 6, ry - 3, r.w - 12, 4);
    R(discItem.color, r.x + 14, ry - 2, 8, 2);
    R(discItem.sleeve, r.x, ry, r.w, r.h - 8);
    R(discItem.color, r.x + 2, ry + 2, r.w - 4, 3);
    R("#fff1d6", r.x + 4, ry + 8, r.w - 8, 2);
    R(discItem.shade, r.x + 4, ry + 12, r.w - 12, 2);

    if (isSel || isHov) {
      const col = isSel ? "#ffd27a" : "#59d3c3";
      R(col, r.x - 1, ry - 1, r.w + 2, 1);
      R(col, r.x - 1, ry, 1, r.h - 8);
      R(col, r.x + r.w, ry, 1, r.h - 8);
    }
  });

  // Floating pixel music notes drifting upward from the spinning record
  if (!reduce) {
    PLAYER_NOTES.forEach((n, idx) => {
      const prog = ((t * 0.35 + n.p) % 1);
      const nx = n.x + Math.round(Math.sin(t * 2 + idx) * 4);
      const ny = Math.round(62 - prog * 36);
      ctx.globalAlpha = (1 - prog) * 0.75;
      R(d.color, nx, ny, 2, 1);
      R(d.color, nx, ny, 1, 3);
      R(d.color, nx - 1, ny + 2, 2, 2);
      ctx.globalAlpha = 1;
    });
  }
}

function selectDisc(idx) {
  if (!SKILL_DISCS.length) return;
  const next = (idx + SKILL_DISCS.length) % SKILL_DISCS.length;
  const changed = next !== playerState.disc;
  playerState.disc = next;
  playerState.track = 0;
  if (changed && !reduce) {
    playerState.insertAnim = 0;
    playerState.arm = 0.2;
  }
  if (typeof renderSkillsPlayerUI === "function") renderSkillsPlayerUI();
}

function stepDisc(delta) {
  selectDisc(playerState.disc + delta);
}

function stepTrack(delta) {
  const d = SKILL_DISCS[playerState.disc];
  if (!d || !d.tracks.length) return;
  playerState.track = (playerState.track + delta + d.tracks.length) % d.tracks.length;
  if (typeof renderSkillsPlayerUI === "function") renderSkillsPlayerUI();
}

function hitTestCabinPlayer(sx, sy) {
  const b = CABIN_PLAYER_BOX;
  return sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h;
}

function hitTestCrateDisc(sx, sy) {
  for (let i = 0; i < CRATE_DISC_RECTS.length; i++) {
    const r = CRATE_DISC_RECTS[i];
    if (sx >= r.x - 1 && sx <= r.x + r.w + 1 && sy >= r.y - 8 && sy <= r.y + r.h) {
      return i;
    }
  }
  return -1;
}

cv.addEventListener("pointermove", () => {
  if (view !== "hub" || busy || (typeof bookOpen !== "undefined" && bookOpen)) {
    playerState.hoveredCab = false;
    playerState.hoveredDisc = -1;
    return;
  }
  if (cur === "skills") {
    const dHit = hitTestCrateDisc(S.sx, S.sy);
    if (dHit !== playerState.hoveredDisc) {
      playerState.hoveredDisc = dHit;
      cv.style.cursor = dHit >= 0 ? "pointer" : "";
    }
  } else if (cur !== "projects" && cur !== "about" && cur !== "contact") {
    const cHit = hitTestCabinPlayer(S.sx, S.sy);
    if (cHit !== playerState.hoveredCab) {
      playerState.hoveredCab = cHit;
      if (cHit) cv.style.cursor = "pointer";
      else if (
        (typeof shelfState === "undefined" || !shelfState.hoveredCab) &&
        (typeof albumState === "undefined" || !albumState.hoveredCab) &&
        (typeof phoneState === "undefined" || !phoneState.hoveredCab)
      )
        cv.style.cursor = "";
    }
  }
});

cv.addEventListener("click", () => {
  if (view !== "hub" || busy || (typeof bookOpen !== "undefined" && bookOpen)) return;
  if (cur === "skills") {
    const dHit = hitTestCrateDisc(S.sx, S.sy);
    if (dHit >= 0) selectDisc(dHit);
  } else if (cur !== "projects" && cur !== "about" && cur !== "contact") {
    if (hitTestCabinPlayer(S.sx, S.sy)) {
      switchSectionWithIris("skills");
    }
  }
});

addEventListener(
  "wheel",
  (e) => {
    if (view !== "hub" || cur !== "skills" || busy) return;
    if (Math.abs(e.deltaY) < 4 && Math.abs(e.deltaX) < 4) return;
    const dir = (e.deltaY || e.deltaX) > 0 ? 1 : -1;
    stepTrack(dir);
  },
  { passive: true },
);
