/* Saaib portfolio - cabin phone table & top-down phone book scene (Contact section)
   Classic script: top-level names are shared with the other files in js/ (load order is set in index.html). */

const CABIN_PHONE_BOX = { x: 242, y: 102, w: 50, h: 36 };

const phoneState = {
  selected: 0,
  hoveredCab: false,
};

/* ===== Static Top-Down Phone Table Layer (L.contact) ===== */
(() => {
  const [c, x] = mk(),
    f = (col, a, b, w = 1, h = 1) => {
      x.fillStyle = col;
      x.fillRect(a, b, w, h);
    };

  // Top-down dark wooden tabletop
  f("#2b160f", -P, -Q, LW, LH);
  for (let y = 0; y < H; y += 16) {
    f(((y / 16) | 0) % 2 ? "#3b2016" : "#331b12", 0, y, W, 16);
    f("#24120b", 0, y, W, 1);
  }
  // Subtle woodgrain knots
  for (let i = 0; i < 24; i++) {
    f("#24120b", (i * 37) % W, (i * 23) % H, 6, 1);
  }

  // --- Top-Down Retro Corded Telephone on Left Side of Table (x=34..102, y=38..118) ---
  // Drop shadow on wood
  f("#1a0c08", 37, 42, 64, 68);
  // Telephone base (deep slate-teal)
  f("#243b4a", 34, 40, 62, 66);
  f("#35566b", 36, 42, 58, 62);
  // Rotary dial plate (cream circle)
  disc(70, 76, 16, "#1b1038", 1, x);
  disc(70, 76, 14, "#fff1d6", 1, x);
  disc(70, 76, 5, "#59d3c3", 1, x);
  // Finger holes around dial
  for (let k = 0; k < 8; k++) {
    const ang = (k / 8) * Math.PI * 2;
    f("#1b1038", 69 + Math.round(Math.cos(ang) * 10), 75 + Math.round(Math.sin(ang) * 10), 2, 2);
  }
  // Handset resting on top (top-down view)
  f("#182833", 32, 44, 18, 58);
  f("#182833", 28, 40, 22, 16); // earpiece
  f("#182833", 28, 90, 22, 16); // mouthpiece
  f("#4a748c", 34, 46, 12, 54);
  // Coiled phone cord trailing down
  for (let cy = 106; cy < 154; cy += 4) {
    f("#182833", 38 + (((cy / 4) | 0) % 2 ? 4 : 0), cy, 6, 3);
  }

  // Small brass coaster & coffee mug below phone (x=54..98, y=126..160)
  disc(78, 144, 13, "#1a0c08", 0.5, x);
  disc(76, 142, 12, "#8f6e3a", 1, x); // coaster
  disc(76, 142, 9, "#f1e3ca", 1, x);  // mug rim
  disc(76, 142, 7, "#4c2819", 1, x);  // coffee

  L.contact = c;
})();

/* ===== Small Phone Table & Phone Book on Right of Fireplace Inside Cabin (called from drawIn) ===== */
function drawCabinPhone(t) {
  const b = CABIN_PHONE_BOX;

  if (phoneState.hoveredCab && cur !== "contact") {
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 6);
    R("#ffd27a", b.x - 1, b.y - 1, b.w + 2, 1);
    R("#ffd27a", b.x - 1, b.y, 1, b.h);
    R("#ffd27a", b.x + b.w, b.y, 1, b.h);
    R("#ffd27a", b.x - 1, b.y + b.h, b.w + 2, 1);
    ctx.globalAlpha = 1;
  }

  // Wooden side table with sage table runner (x=244..290, y=118..136)
  R("#2a140f", 246, 122, 3, 14);
  R("#2a140f", 285, 122, 3, 14);
  R("#3a2014", 244, 118, 46, 4);
  R("#6b3d28", 244, 118, 46, 1);
  R("#4f806b", 258, 118, 18, 5);
  R("#8fb8a2", 260, 118, 14, 1);

  // Tiny brass lamp on far-left corner
  R("#8f6e3a", 246, 113, 3, 5);
  R("#ffd27a", 245, 109, 5, 4);
  if (!reduce) disc(247, 111, 5, "#ffd27a", 0.08 + 0.03 * Math.sin(t * 5));

  // Vintage telephone
  R("#243b4a", 253, 111, 14, 7);
  R("#59d3c3", 258, 113, 4, 3);
  R("#ffd27a", 256, 111, 8, 1);
  R("#182833", 252, 108, 16, 3);
  R("#4a748c", 254, 108, 12, 2);

  // Layered Yellow & Navy Phone Book on right of table
  R("#243b4a", 270, 113, 18, 5);
  R("#ffd27a", 271, 112, 16, 4);
  R("#fff4de", 272, 114, 14, 2);
  R("#e8648a", 283, 116, 2, 3);
}

/* ===== Full-Screen Top-Down Contact Scene (cur === "contact") ===== */
function drawContactScene(t) {
  ctx.clearRect(0, 0, W, H);
  lay(L.contact, 0);
  if (!reduce) {
    disc(38, 22, 46 + Math.sin(t * 4) * 2, "#ffd27a", 0.09);
    disc(72, 75, 44, "#59d3c3", 0.04);
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.45 + i / 3) % 1;
      const sx = 76 + Math.round(Math.sin(t * 3 + i * 2) * 2);
      const sy = Math.round(132 - p * 12);
      ctx.globalAlpha = (1 - p) * 0.45;
      R("#fff1d6", sx, sy, 2, 1);
      ctx.globalAlpha = 1;
    }
  }
}

function renderContactUI() {
  const stage = $("#contact-stage");
  if (!stage || typeof CONTACT_LINKS === "undefined") return;
  $("#pb-title").textContent = CONTACT_INFO.title;
  $("#pb-sub").textContent = CONTACT_INFO.subtitle;
  $("#pb-owner").textContent = CONTACT_INFO.owner;

  const list = $("#pb-list");
  list.textContent = "";
  const idx = (phoneState.selected + CONTACT_LINKS.length) % CONTACT_LINKS.length;
  phoneState.selected = idx;

  CONTACT_LINKS.forEach((item, i) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "pb-entry" + (i === idx ? " on" : "");
    a.href = item.url;
    if (item.url.startsWith("http")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    a.style.setProperty("--pb-col", item.color || "#59d3c3");
    a.innerHTML =
      `<div class="pb-row">` +
      `<span class="pb-plat"></span>` +
      `<span class="pb-arrow" aria-hidden="true">-&gt;</span>` +
      `</div>` +
      `<strong class="pb-handle"></strong>` +
      `<span class="pb-note"></span>`;
    $(".pb-plat", a).textContent = item.platform;
    $(".pb-handle", a).textContent = item.handle;
    $(".pb-note", a).textContent = item.note;
    a.onmouseenter = () => {
      phoneState.selected = i;
      [...list.querySelectorAll(".pb-entry")].forEach((el, j) => el.classList.toggle("on", j === i));
    };
    li.append(a);
    list.append(li);
  });
}

function stepContact(delta) {
  if (!CONTACT_LINKS.length) return;
  phoneState.selected = (phoneState.selected + delta + CONTACT_LINKS.length) % CONTACT_LINKS.length;
  const entries = document.querySelectorAll("#pb-list .pb-entry");
  entries.forEach((el, i) => el.classList.toggle("on", i === phoneState.selected));
  if (entries[phoneState.selected]) {
    entries[phoneState.selected].focus({ preventScroll: true });
    entries[phoneState.selected].scrollIntoView({ block: "nearest" });
  }
}

function hitTestCabinPhone(sx, sy) {
  if (Number.isNaN(sx) || Number.isNaN(sy)) return false;
  const b = CABIN_PHONE_BOX;
  return sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h;
}

cv.addEventListener("pointermove", () => {
  if (view !== "hub" || busy || (typeof bookOpen !== "undefined" && bookOpen)) {
    phoneState.hoveredCab = false;
    return;
  }
  if (cur !== "projects" && cur !== "skills" && cur !== "about" && cur !== "contact") {
    const pHit = hitTestCabinPhone(S.sx, S.sy);
    if (pHit !== phoneState.hoveredCab) {
      phoneState.hoveredCab = pHit;
      if (pHit) cv.style.cursor = "pointer";
      else if (
        (typeof shelfState === "undefined" || !shelfState.hoveredCab) &&
        (typeof playerState === "undefined" || !playerState.hoveredCab) &&
        (typeof albumState === "undefined" || !albumState.hoveredCab)
      ) {
        cv.style.cursor = "";
      }
    }
  } else {
    phoneState.hoveredCab = false;
  }
});

cv.addEventListener("click", () => {
  if (view !== "hub" || busy || (typeof bookOpen !== "undefined" && bookOpen)) return;
  if (cur !== "projects" && cur !== "skills" && cur !== "about" && cur !== "contact") {
    if (hitTestCabinPhone(S.sx, S.sy)) {
      switchSectionWithIris("contact");
    }
  }
});

addEventListener(
  "wheel",
  (e) => {
    if (view !== "hub" || cur !== "contact" || busy) return;
    if (Math.abs(e.deltaY) < 4 && Math.abs(e.deltaX) < 4) return;
    const dir = (e.deltaY || e.deltaX) > 0 ? 1 : -1;
    stepContact(dir);
  },
  { passive: true },
);
