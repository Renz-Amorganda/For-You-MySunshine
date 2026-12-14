/*
 * ==========================================================================
 *  FLOWERS & LOVE NOTES FOR ZARYN
 *  Edit any flower title, dedication line, or message lines below.
 * ==========================================================================
 */

const FLOWERS = [
  {
    id: "rose",
    name: "Crimson Rose",
    dedication: "for how fierce your love is",
    swatch: "#c92a42",
    cx: 340,
    cy: 256,
    hitRadius: 68,
    lines: [
      "Everytime I see red roses now I just think of how you couldn't take your eyes off them at the store",
      "They remind me of how openly and fiercely you love me without stopping",
      "You wear your heart right out in your sleeve and fight for us even when people doubted us",
      "And just like a rose you've got your little thorns when you get huffy and sting me",
      "Which makes me want to hold you tighter in my hand",
      "You shouldn't ever have to buy your own roses while you have me sunshine"
    ]
  },
  {
    id: "sunflower",
    name: "Golden Sunflower",
    dedication: "for why I call you my sunshine",
    swatch: "#e8a320",
    cx: 214,
    cy: 218,
    hitRadius: 68,
    lines: [
      "It wouldnt be a bouquet without me putting the namesake flower right in it",
      "Sunflowers remind me of how you somehow bring warmth into my days and nights when you're drained yourself",
      "My days are pretty grey and quiet on their own",
      "Then you show up telling me about your day and suddenly everything feels bright again",
      "You've been my sunshine for four years and that's never changing"
    ]
  },
  {
    id: "peony",
    name: "Blush Peony",
    dedication: "for your softer small side",
    swatch: "#e88da6",
    cx: 466,
    cy: 224,
    hitRadius: 66,
    lines: [
      "Peonies look all menacing and bold on the outside until you touch the flower and realize how soft every layer actually is",
      "They remind me of the side of you that only comes out when you finally feel safe enough to stop leading",
      "Behind how headstrong and solution oriented you have to be all week you're really just my prince who wants to sit on my lap and be loved",
      "Every layer of you from playful to sleepy and small is my favorite thing in the world to take care of"
    ]
  },
  {
    id: "lavender",
    name: "English Lavender",
    dedication: "for how gentle your nature is",
    swatch: "#9c89d6",
    cx: 138,
    cy: 334,
    hitRadius: 62,
    lines: [
      "Lavender is supposed to calm everything around it and that reminds me of how patient your heart actually is",
      "Even when school and shifts tire you out you still show up to volunteer and work",
      "You give people so much grace and empathy even when you don't realize you're doing it",
      "I want to be the place that brings you that same calm back whenever everything starts feeling too loud"
    ]
  },
  {
    id: "forgetmenot",
    name: "Forget Me Nots",
    dedication: "for fourteen hours apart and still in my heart",
    swatch: "#6faef0",
    cx: 520,
    cy: 344,
    hitRadius: 62,
    lines: [
      "These tiny blue blooms remind me of all the messages, reels and thoughts you leave for me while I'm asleep or while we're hanging out",
      "Each one looks small on its own until you step back and see all of them together",
      "Even with everything trying to keep us apart you've embedded yourself into everything I do",
      "Everytime I look away from my work my mind wanders right back to you waiting for the day I finally get to you"
    ]
  },
  {
    id: "camellia",
    name: "White Camellia",
    dedication: "for your voice and your stories",
    swatch: "#f2ece1",
    cx: 244,
    cy: 374,
    hitRadius: 60,
    lines: [
      "Camellias look like something thats from one of the stories or poems you like to reference",
      "You put so much thought and care into every word you give me",
      "Hearing your voice at the end of a long week is still my favorite sound in the world"
    ]
  },
  {
    id: "marigold",
    name: "Warm Marigold",
    dedication: "for how stubbornly you keep shining",
    swatch: "#eb7d22",
    cx: 404,
    cy: 382,
    hitRadius: 60,
    lines: [
      "Marigolds bloom right through the cold that would wither other flowers and that reminds me of you",
      "Whether it's pushing through a rough exam or dealing with cramps and long shifts you never stay down for long",
      "You work way harder than you ever give yourself credit for",
      "I'm proud of who you are right now sunshine and I can't wait to spend the rest of my life loving each side of you"
    ]
  }
];

const RIBBON_CARD = {
  id: "ribbon",
  name: "Tucked inside the ribbon",
  dedication: "for my future husband",
  lines: [
    "Until the day I can meet you in the airport you hand me the blue friend plush and I pull you onto my embrace for real every single one of these belongs to you",
    "Thank you for loving me for being patient with me and for letting me love you back the way you deserve",
    "I love you more than there's darkness between the stars sunshine"
  ]
};

/*
 * ==========================================================================
 *  PAINTERLY BOTANICAL SVG RENDERER
 * ==========================================================================
 */

function polar(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function organicJitter(index, salt = 1) {
  const s = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1; // -1..1 deterministic organic variation
}

function drawOrganicPetal(cx, cy, angleDeg, innerR, length, width, tipRound = 0.6, skew = 0) {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const px = -sin;
  const py = cos;

  const bx = cx + innerR * cos;
  const by = cy + innerR * sin;
  const tx = cx + (innerR + length) * cos + skew * px;
  const ty = cy + (innerR + length) * sin + skew * py;

  const mid1 = innerR + length * 0.32;
  const mid2 = innerR + length * (0.52 + tipRound * 0.36);

  const c1Lx = cx + mid1 * cos + width * 0.72 * px;
  const c1Ly = cy + mid1 * sin + width * 0.72 * py;
  const c2Lx = cx + mid2 * cos + (width * tipRound + skew * 0.5) * px;
  const c2Ly = cy + mid2 * sin + (width * tipRound + skew * 0.5) * py;

  const c2Rx = cx + mid2 * cos - (width * tipRound - skew * 0.5) * px;
  const c2Ry = cy + mid2 * sin - (width * tipRound - skew * 0.5) * py;
  const c1Rx = cx + mid1 * cos - width * 0.72 * px;
  const c1Ry = cy + mid1 * sin - width * 0.72 * py;

  return `M ${fmt(bx)} ${fmt(by)} C ${fmt(c1Lx)} ${fmt(c1Ly)}, ${fmt(c2Lx)} ${fmt(c2Ly)}, ${fmt(tx)} ${fmt(ty)} C ${fmt(c2Rx)} ${fmt(c2Ry)}, ${fmt(c1Rx)} ${fmt(c1Ry)}, ${fmt(bx)} ${fmt(by)} Z`;
}

function drawRuffledPetal(cx, cy, angleDeg, innerR, length, width) {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const px = -sin;
  const py = cos;

  const bx = cx + innerR * cos;
  const by = cy + innerR * sin;
  const notchX = cx + (innerR + length * 0.92) * cos;
  const notchY = cy + (innerR + length * 0.92) * sin;

  const lobeLx = cx + (innerR + length) * cos + width * 0.42 * px;
  const lobeLy = cy + (innerR + length) * sin + width * 0.42 * py;
  const lobeRx = cx + (innerR + length) * cos - width * 0.42 * px;
  const lobeRy = cy + (innerR + length) * sin - width * 0.42 * py;

  const cLx = cx + (innerR + length * 0.5) * cos + width * 1.05 * px;
  const cLy = cy + (innerR + length * 0.5) * sin + width * 1.05 * py;
  const cRx = cx + (innerR + length * 0.5) * cos - width * 1.05 * px;
  const cRy = cy + (innerR + length * 0.5) * sin - width * 1.05 * py;

  return `M ${fmt(bx)} ${fmt(by)} Q ${fmt(cLx)} ${fmt(cLy)} ${fmt(lobeLx)} ${fmt(lobeLy)} Q ${fmt(notchX)} ${fmt(notchY)} ${fmt(lobeRx)} ${fmt(lobeRy)} Q ${fmt(cRx)} ${fmt(cRy)} ${fmt(bx)} ${fmt(by)} Z`;
}

function buildPainterlyDefs(prefix = "") {
  return `
    <defs>
      <!-- Rose velvet gradients -->
      <radialGradient id="${prefix}roseOuter" cx="50%" cy="45%" r="58%">
        <stop offset="0%" stop-color="#4d0915"/>
        <stop offset="58%" stop-color="#8c162b"/>
        <stop offset="100%" stop-color="#b8253f"/>
      </radialGradient>
      <radialGradient id="${prefix}roseMid" cx="48%" cy="42%" r="55%">
        <stop offset="0%" stop-color="#7a1123"/>
        <stop offset="60%" stop-color="#c92944"/>
        <stop offset="100%" stop-color="#eb5b73"/>
      </radialGradient>
      <radialGradient id="${prefix}roseCore" cx="45%" cy="40%" r="55%">
        <stop offset="0%" stop-color="#9e172e"/>
        <stop offset="65%" stop-color="#e33e5a"/>
        <stop offset="100%" stop-color="#f78da0"/>
      </radialGradient>

      <!-- Sunflower honey-gold gradients -->
      <linearGradient id="${prefix}sunRay" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffd86b"/>
        <stop offset="55%" stop-color="#f0a824"/>
        <stop offset="100%" stop-color="#c4710c"/>
      </linearGradient>
      <radialGradient id="${prefix}sunDisc" cx="45%" cy="42%" r="55%">
        <stop offset="0%" stop-color="#1f1208"/>
        <stop offset="72%" stop-color="#3b2310"/>
        <stop offset="100%" stop-color="#6e4318"/>
      </radialGradient>

      <!-- Blush peony watercolor gradients -->
      <radialGradient id="${prefix}peonyOuter" cx="50%" cy="50%" r="56%">
        <stop offset="0%" stop-color="#a84662"/>
        <stop offset="65%" stop-color="#d97994"/>
        <stop offset="100%" stop-color="#f2b6c8"/>
      </radialGradient>
      <radialGradient id="${prefix}peonyInner" cx="48%" cy="44%" r="54%">
        <stop offset="0%" stop-color="#cf6b87"/>
        <stop offset="58%" stop-color="#f2acc0"/>
        <stop offset="100%" stop-color="#fde3eb"/>
      </radialGradient>

      <!-- Camellia porcelain pearl gradient -->
      <radialGradient id="${prefix}camelliaPearl" cx="48%" cy="45%" r="56%">
        <stop offset="0%" stop-color="#cfc5b7"/>
        <stop offset="55%" stop-color="#ede6dc"/>
        <stop offset="100%" stop-color="#fcfaf7"/>
      </radialGradient>

      <!-- Marigold sunset ember gradient -->
      <radialGradient id="${prefix}marigoldGlow" cx="50%" cy="48%" r="55%">
        <stop offset="0%" stop-color="#8c2d09"/>
        <stop offset="55%" stop-color="#de6918"/>
        <stop offset="100%" stop-color="#fab846"/>
      </radialGradient>

      <!-- Forget-me-not sky gradient -->
      <radialGradient id="${prefix}skyPetal" cx="45%" cy="45%" r="60%">
        <stop offset="0%" stop-color="#3f7ec2"/>
        <stop offset="62%" stop-color="#75b5f2"/>
        <stop offset="100%" stop-color="#b8dcff"/>
      </radialGradient>

      <!-- Cream florist parchment paper & tissue wrap -->
      <linearGradient id="${prefix}parchmentLeft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f2e5d5"/>
        <stop offset="55%" stop-color="#dfcBB4"/>
        <stop offset="100%" stop-color="#bfa68c"/>
      </linearGradient>
      <linearGradient id="${prefix}parchmentRight" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f7ece0"/>
        <stop offset="52%" stop-color="#e6d3bd"/>
        <stop offset="100%" stop-color="#c7ae93"/>
      </linearGradient>
      <linearGradient id="${prefix}parchmentBack" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stop-color="#d4bea6"/>
        <stop offset="100%" stop-color="#9e8770"/>
      </linearGradient>
      <linearGradient id="${prefix}blushTissue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fae9ec" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#e8c5cc" stop-opacity="0.78"/>
      </linearGradient>

      <!-- Crimson satin ribbon gradient -->
      <linearGradient id="${prefix}satinRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ba2d44"/>
        <stop offset="48%" stop-color="#8f1b2e"/>
        <stop offset="100%" stop-color="#69101f"/>
      </linearGradient>

      <!-- Soft romantic drop shadow for bouquet depth -->
      <filter id="${prefix}bloomShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#0d070a" flood-opacity="0.38"/>
      </filter>
    </defs>
  `;
}

function renderRoseMarkup(cx, cy, scale = 1, p = "") {
  let out = `<g transform="translate(${fmt(cx)} ${fmt(cy)}) scale(${fmt(scale)}) translate(${fmt(-cx)} ${fmt(-cy)})" filter="url(#${p}bloomShadow)">`;
  // Lush dark rose leaves tucked beneath
  for (const [a, len] of [[-142, 42], [-34, 38], [42, 40], [156, 38], [206, 34]]) {
    const d = drawOrganicPetal(cx, cy, a, 24, len, 15, 0.38, 2);
    out += `<path d="${d}" fill="#284231" stroke="#3c5e47" stroke-width="0.7"/>`;
  }
  // Outer ruffled velvet petals with organic asymmetry
  for (let i = 0; i < 8; i++) {
    const j = organicJitter(i, 1);
    const a = i * 45 + 10 + j * 5;
    const d = drawOrganicPetal(cx, cy, a, 4, 54 + j * 3, 32, 0.82, j * 4);
    out += `<path d="${d}" fill="url(#${p}roseOuter)" stroke="#d64b62" stroke-width="0.55" opacity="0.96"/>`;
  }
  // Cupped mid-tier rose petals
  for (let i = 0; i < 6; i++) {
    const j = organicJitter(i, 2);
    const a = i * 60 + 28 + j * 6;
    const d = drawOrganicPetal(cx, cy, a, 3, 40 + j * 2, 26, 0.85, j * 3);
    out += `<path d="${d}" fill="url(#${p}roseMid)" stroke="#f0788c" stroke-width="0.55"/>`;
  }
  // Sweeping inner spiral petals
  for (let i = 0; i < 5; i++) {
    const a = i * 72 + 14;
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - 12)}" rx="18" ry="14" fill="url(#${p}roseCore)" stroke="#f7a3b1" stroke-width="0.55" transform="rotate(${a} ${fmt(cx)} ${fmt(cy)})"/>`;
  }
  for (let i = 0; i < 3; i++) {
    const a = i * 120 + 38;
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - 6)}" rx="11" ry="8.5" fill="url(#${p}roseCore)" stroke="#fad0d7" stroke-width="0.6" transform="rotate(${a} ${fmt(cx)} ${fmt(cy)})"/>`;
  }
  out += `<path d="M ${fmt(cx - 5)} ${fmt(cy - 1)} C ${fmt(cx - 2)} ${fmt(cy - 6)}, ${fmt(cx + 6)} ${fmt(cy - 5)}, ${fmt(cx + 4)} ${fmt(cy + 2)} C ${fmt(cx + 1)} ${fmt(cy + 6)}, ${fmt(cx - 5)} ${fmt(cy + 4)}, ${fmt(cx - 3)} ${fmt(cy)}" fill="none" stroke="#ffd6dd" stroke-width="1.15" stroke-linecap="round" opacity="0.88"/>`;
  out += `</g>`;
  return out;
}

function renderSunflowerMarkup(cx, cy, scale = 1, p = "") {
  let out = `<g transform="translate(${fmt(cx)} ${fmt(cy)}) scale(${fmt(scale)}) translate(${fmt(-cx)} ${fmt(-cy)})" filter="url(#${p}bloomShadow)">`;
  const count = 20;
  // Back warm amber petals
  for (let i = 0; i < count; i++) {
    const j = organicJitter(i, 3);
    const a = i * (360 / count) + 9 + j * 2.5;
    const d = drawOrganicPetal(cx, cy, a, 20, 40 + j * 2.5, 10.5, 0.36, j * 2.2);
    out += `<path d="${d}" fill="#cf7f13" stroke="#b36809" stroke-width="0.5"/>`;
  }
  // Front honey-gold petals
  for (let i = 0; i < count; i++) {
    const j = organicJitter(i, 4);
    const a = i * (360 / count) + j * 2;
    const d = drawOrganicPetal(cx, cy, a, 19, 41 + j * 2, 11, 0.4, j * 2);
    out += `<path d="${d}" fill="url(#${p}sunRay)" stroke="#f7cf68" stroke-width="0.45"/>`;
  }
  // Warm seed center with Fibonacci spiral
  out += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="23.5" fill="url(#${p}sunDisc)" stroke="#8c571c" stroke-width="1.2"/>`;
  for (let n = 1; n <= 60; n++) {
    const r = 2.42 * Math.sqrt(n);
    const theta = n * 137.508;
    const [sx, sy] = polar(cx, cy, r, theta);
    const seedColor = n > 44 ? "#dea035" : n > 26 ? "#7d4f1d" : "#4a2c0f";
    out += `<circle cx="${fmt(sx)}" cy="${fmt(sy)}" r="${n > 44 ? 1.5 : 1.2}" fill="${seedColor}"/>`;
  }
  out += `</g>`;
  return out;
}

function renderPeonyMarkup(cx, cy, scale = 1, p = "") {
  let out = `<g transform="translate(${fmt(cx)} ${fmt(cy)}) scale(${fmt(scale)}) translate(${fmt(-cx)} ${fmt(-cy)})" filter="url(#${p}bloomShadow)">`;
  for (const a of [-130, -40, 52, 148]) {
    const d = drawOrganicPetal(cx, cy, a, 24, 34, 13, 0.4, 1.5);
    out += `<path d="${d}" fill="#2b4534" stroke="#3f614a" stroke-width="0.6"/>`;
  }
  // Outer lush ruffled bowl
  for (let i = 0; i < 10; i++) {
    const j = organicJitter(i, 5);
    const a = i * 36 + 6 + j * 4;
    const d = drawRuffledPetal(cx, cy, a, 4, 51 + j * 2.5, 25);
    out += `<path d="${d}" fill="url(#${p}peonyOuter)" stroke="#f5c4d2" stroke-width="0.55"/>`;
  }
  // Mid ruffled blush petals
  for (let i = 0; i < 8; i++) {
    const j = organicJitter(i, 6);
    const a = i * 45 + 20 + j * 5;
    const d = drawRuffledPetal(cx, cy, a, 3, 39 + j * 2, 22);
    out += `<path d="${d}" fill="url(#${p}peonyInner)" stroke="#fde6ed" stroke-width="0.55"/>`;
  }
  // Inner cloud-soft petals
  for (let i = 0; i < 6; i++) {
    const a = i * 60 + 12;
    const d = drawRuffledPetal(cx, cy, a, 2, 26, 17);
    out += `<path d="${d}" fill="url(#${p}peonyInner)" stroke="#fff2f6" stroke-width="0.6"/>`;
  }
  // Golden stamens peeking through
  for (let i = 0; i < 16; i++) {
    const a = i * (360 / 16);
    const [x2, y2] = polar(cx, cy, 10 + (i % 3) * 2.5, a);
    out += `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="#e5a93c" stroke-width="0.9"/>`;
    out += `<circle cx="${fmt(x2)}" cy="${fmt(y2)}" r="1.5" fill="#ffe07d"/>`;
  }
  for (let i = 0; i < 3; i++) {
    const a = i * 120 + 25;
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - 5)}" rx="9.5" ry="7" fill="#fad4e0" stroke="#fff5f8" stroke-width="0.55" transform="rotate(${a} ${fmt(cx)} ${fmt(cy)})"/>`;
  }
  out += `</g>`;
  return out;
}

function renderLavenderMarkup(cx, cy, scale = 1, p = "") {
  let out = `<g transform="translate(${fmt(cx)} ${fmt(cy)}) scale(${fmt(scale)}) translate(${fmt(-cx)} ${fmt(-cy)})" filter="url(#${p}bloomShadow)">`;
  const spikes = [
    { ox: -19, oy: 12, rot: -20, len: 76 },
    { ox: 0, oy: -5, rot: -8, len: 84 },
    { ox: 18, oy: 9, rot: 4, len: 72 }
  ];
  for (const sp of spikes) {
    const sx = cx + sp.ox;
    const sy = cy + sp.oy + 28;
    out += `<g transform="rotate(${sp.rot} ${fmt(sx)} ${fmt(sy)})">`;
    out += `<path d="M ${fmt(sx)} ${fmt(sy + 18)} Q ${fmt(sx - 2)} ${fmt(sy - sp.len * 0.5)} ${fmt(sx)} ${fmt(sy - sp.len)}" fill="none" stroke="#536e5a" stroke-width="2.2" stroke-linecap="round"/>`;
    out += `<path d="M ${fmt(sx)} ${fmt(sy + 8)} Q ${fmt(sx - 14)} ${fmt(sy - 4)} ${fmt(sx - 18)} ${fmt(sy - 18)} Q ${fmt(sx - 6)} ${fmt(sy - 6)} ${fmt(sx)} ${fmt(sy + 4)} Z" fill="#4b6654"/>`;
    out += `<path d="M ${fmt(sx)} ${fmt(sy + 8)} Q ${fmt(sx + 14)} ${fmt(sy - 4)} ${fmt(sx + 18)} ${fmt(sy - 18)} Q ${fmt(sx + 6)} ${fmt(sy - 6)} ${fmt(sx)} ${fmt(sy + 4)} Z" fill="#587562"/>`;

    const tiers = 7;
    for (let t = 0; t < tiers; t++) {
      const wy = sy - 8 - t * (sp.len / (tiers + 0.4));
      const spread = (1 - t / (tiers + 2)) * 8.8 + 2.5;
      const cDark = t % 2 === 0 ? "#6955a3" : "#7864b5";
      const cLight = t > 4 ? "#c7baf2" : "#a594de";
      out += `<ellipse cx="${fmt(sx - spread)}" cy="${fmt(wy)}" rx="5.4" ry="3.5" transform="rotate(-32 ${fmt(sx - spread)} ${fmt(wy)})" fill="${cDark}" stroke="#cbbef5" stroke-width="0.45"/>`;
      out += `<ellipse cx="${fmt(sx + spread)}" cy="${fmt(wy)}" rx="5.4" ry="3.5" transform="rotate(32 ${fmt(sx + spread)} ${fmt(wy)})" fill="#8976c7" stroke="#cbbef5" stroke-width="0.45"/>`;
      out += `<ellipse cx="${fmt(sx)}" cy="${fmt(wy - 2)}" rx="4.3" ry="5.6" fill="${cLight}"/>`;
    }
    out += `<ellipse cx="${fmt(sx)}" cy="${fmt(sy - sp.len - 3)}" rx="3.5" ry="5.5" fill="#d5caf7"/>`;
    out += `</g>`;
  }
  out += `</g>`;
  return out;
}

function renderSingleForgetMeNot(bx, by, rScale = 1, rot = 0, p = "") {
  let s = `<g transform="translate(${fmt(bx)} ${fmt(by)}) rotate(${rot}) scale(${rScale}) translate(${fmt(-bx)} ${fmt(-by)})">`;
  for (let i = 0; i < 5; i++) {
    const a = i * 72 - 18;
    const d = drawRuffledPetal(bx, by, a, 3.2, 16.5, 10.5);
    s += `<path d="${d}" fill="url(#${p}skyPetal)" stroke="#cde6ff" stroke-width="0.5"/>`;
  }
  s += `<circle cx="${fmt(bx)}" cy="${fmt(by)}" r="5" fill="#fffdf7"/>`;
  s += `<circle cx="${fmt(bx)}" cy="${fmt(by)}" r="3.4" fill="#f7c640"/>`;
  s += `<circle cx="${fmt(bx)}" cy="${fmt(by)}" r="1.4" fill="#2e2113"/>`;
  s += `</g>`;
  return s;
}

function renderForgetMeNotMarkup(cx, cy, scale = 1, p = "") {
  let out = `<g transform="translate(${fmt(cx)} ${fmt(cy)}) scale(${fmt(scale)}) translate(${fmt(-cx)} ${fmt(-cy)})" filter="url(#${p}bloomShadow)">`;
  const blooms = [
    { dx: -22, dy: -16, s: 0.98, r: -14 },
    { dx: 19, dy: -22, s: 0.92, r: 19 },
    { dx: 1, dy: 4, s: 1.1, r: 8 },
    { dx: -24, dy: 21, s: 0.9, r: 24 },
    { dx: 24, dy: 15, s: 0.95, r: -18 }
  ];
  for (const b of blooms) {
    out += `<path d="M ${fmt(cx)} ${fmt(cy + 34)} Q ${fmt(cx + b.dx * 0.4)} ${fmt(cy + 14)} ${fmt(cx + b.dx)} ${fmt(cy + b.dy)}" fill="none" stroke="#46664f" stroke-width="1.6"/>`;
  }
  out += `<circle cx="${fmt(cx + 35)}" cy="${fmt(cy - 5)}" r="4.4" fill="#a8c7f0" stroke="#dceaff" stroke-width="0.6"/>`;
  out += `<circle cx="${fmt(cx - 6)}" cy="${fmt(cy - 34)}" r="4" fill="#c3ace8" stroke="#e5daf7" stroke-width="0.6"/>`;
  for (const b of blooms) {
    out += renderSingleForgetMeNot(cx + b.dx, cy + b.dy, b.s, b.r, p);
  }
  out += `</g>`;
  return out;
}

function renderCamelliaMarkup(cx, cy, scale = 1, p = "") {
  let out = `<g transform="translate(${fmt(cx)} ${fmt(cy)}) scale(${fmt(scale)}) translate(${fmt(-cx)} ${fmt(-cy)})" filter="url(#${p}bloomShadow)">`;
  for (const a of [-144, 36, 162]) {
    const d = drawOrganicPetal(cx, cy, a, 22, 36, 15, 0.48, 1.5);
    out += `<path d="${d}" fill="#243d2c" stroke="#395c44" stroke-width="0.7"/>`;
  }
  const rings = [
    { count: 10, inner: 5, len: 43, w: 19, rot: 4 },
    { count: 9, inner: 4, len: 34, w: 16.5, rot: 22 },
    { count: 8, inner: 3, len: 25, w: 13.5, rot: 11 },
    { count: 6, inner: 2, len: 15.5, w: 10.5, rot: 32 }
  ];
  for (const rg of rings) {
    for (let i = 0; i < rg.count; i++) {
      const j = organicJitter(i, rg.count);
      const a = i * (360 / rg.count) + rg.rot + j * 2;
      const d = drawOrganicPetal(cx, cy, a, rg.inner, rg.len, rg.w, 0.72, j * 1.5);
      out += `<path d="${d}" fill="url(#${p}camelliaPearl)" stroke="#ffffff" stroke-width="0.55"/>`;
    }
  }
  out += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="7" fill="#e0a93a"/>`;
  for (let i = 0; i < 12; i++) {
    const [sx, sy] = polar(cx, cy, 4.8, i * 30);
    out += `<circle cx="${fmt(sx)}" cy="${fmt(sy)}" r="1.4" fill="#ffe27a"/>`;
  }
  out += `</g>`;
  return out;
}

function renderMarigoldMarkup(cx, cy, scale = 1, p = "") {
  let out = `<g transform="translate(${fmt(cx)} ${fmt(cy)}) scale(${fmt(scale)}) translate(${fmt(-cx)} ${fmt(-cy)})" filter="url(#${p}bloomShadow)">`;
  const tiers = [
    { count: 14, inner: 4, len: 43, w: 16, rot: 0 },
    { count: 12, inner: 3.5, len: 34, w: 14, rot: 14 },
    { count: 10, inner: 3, len: 25, w: 12, rot: 26 },
    { count: 7, inner: 2, len: 15, w: 9.5, rot: 9 }
  ];
  for (const tr of tiers) {
    for (let i = 0; i < tr.count; i++) {
      const j = organicJitter(i, tr.count + 7);
      const a = i * (360 / tr.count) + tr.rot + j * 2.5;
      const d = drawRuffledPetal(cx, cy, a, tr.inner, tr.len, tr.w);
      out += `<path d="${d}" fill="url(#${p}marigoldGlow)" stroke="#ffd275" stroke-width="0.45"/>`;
    }
  }
  out += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="5" fill="#ad3f0a"/>`;
  out += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.6" fill="#ffd15c"/>`;
  out += `</g>`;
  return out;
}

function renderSingleFlowerById(id, cx, cy, scale = 1, prefix = "") {
  switch (id) {
    case "rose":
      return renderRoseMarkup(cx, cy, scale, prefix);
    case "sunflower":
      return renderSunflowerMarkup(cx, cy, scale, prefix);
    case "peony":
      return renderPeonyMarkup(cx, cy, scale, prefix);
    case "lavender":
      return renderLavenderMarkup(cx, cy, scale, prefix);
    case "forgetmenot":
      return renderForgetMeNotMarkup(cx, cy, scale, prefix);
    case "camellia":
      return renderCamelliaMarkup(cx, cy, scale, prefix);
    case "marigold":
      return renderMarigoldMarkup(cx, cy, scale, prefix);
    default:
      return "";
  }
}

function renderFoliageSprig(x1, y1, x2, y2, curveX, curveY, leafPairs = 5) {
  let s = `<path d="M ${x1} ${y1} Q ${curveX} ${curveY} ${x2} ${y2}" fill="none" stroke="#3c5944" stroke-width="2.2" stroke-linecap="round"/>`;
  for (let i = 1; i <= leafPairs; i++) {
    const t = i / (leafPairs + 0.5);
    const mt = 1 - t;
    const bx = mt * mt * x1 + 2 * mt * t * curveX + t * t * x2;
    const by = mt * mt * y1 + 2 * mt * t * curveY + t * t * y2;
    const baseAngle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    const size = 28 - i * 2.2;
    const dL = drawOrganicPetal(bx, by, baseAngle - 44, 2, size, size * 0.46, 0.52, 1.5);
    const dR = drawOrganicPetal(bx, by, baseAngle + 44, 2, size, size * 0.46, 0.52, -1.5);
    s += `<path d="${dL}" fill="#294231" stroke="#3f6149" stroke-width="0.65"/>`;
    s += `<path d="${dR}" fill="#304d39" stroke="#476e53" stroke-width="0.65"/>`;
  }
  return s;
}

function renderWaxSealSVG() {
  return `
    <svg class="wax-seal-svg" viewBox="0 0 64 64" width="42" height="42" aria-hidden="true">
      <defs>
        <radialGradient id="waxGrad" cx="38%" cy="34%" r="62%">
          <stop offset="0%" stop-color="#cf3a52"/>
          <stop offset="58%" stop-color="#991c31"/>
          <stop offset="100%" stop-color="#630e1c"/>
        </radialGradient>
      </defs>
      <path d="M32 4 C39 3, 45 7, 50 11 C56 15, 61 22, 60 31 C60 39, 57 47, 51 53 C45 59, 38 61, 30 60 C21 60, 13 56, 8 49 C4 42, 3 34, 5 25 C7 16, 13 10, 21 6 C25 4, 28 4, 32 4 Z"
            fill="url(#waxGrad)"/>
      <circle cx="32" cy="32" r="20" fill="none" stroke="#e87d8f" stroke-width="1" opacity="0.55"/>
      <circle cx="32" cy="32" r="17.5" fill="none" stroke="#4a0813" stroke-width="1" opacity="0.55"/>
      <path d="M32 40.5 C32 40.5, 22.5 34, 22.5 27.8 C22.5 24.8, 24.9 22.6, 27.7 22.6 C29.6 22.6, 31.2 23.7, 32 25.2 C32.8 23.7, 34.4 22.6, 36.3 22.6 C39.1 22.6, 41.5 24.8, 41.5 27.8 C41.5 34, 32 40.5, 32 40.5 Z"
            fill="#f5bdc7" opacity="0.88"/>
    </svg>
  `;
}

function buildBouquetSVG() {
  const tieX = 340;
  const tieY = 548;

  let svg = buildPainterlyDefs("bq-");

  // Warm cream parchment back sheet & soft blush florist tissue collar cradling the blooms
  svg += `
    <g class="bouquet-wrap-back" aria-hidden="true">
      <!-- Outer cream parchment back fan -->
      <path d="M 142 382 Q 238 336 340 356 Q 442 336 538 382 L 432 566 L 340 584 L 248 566 Z"
            fill="url(#bq-parchmentBack)" stroke="#e8d6c1" stroke-width="1" opacity="0.92"/>
      <!-- Soft blush tissue paper peaks behind the flowers -->
      <path d="M 176 362 L 226 312 L 284 344 L 340 296 L 398 344 L 456 310 L 504 364 L 424 548 L 256 548 Z"
            fill="url(#bq-blushTissue)" stroke="#fff5f7" stroke-width="0.9"/>
    </g>
  `;

  // Lush botanical foliage & eucalyptus
  svg += `<g class="bouquet-foliage" aria-hidden="true">`;
  svg += renderFoliageSprig(340, 514, 108, 214, 194, 330, 5);
  svg += renderFoliageSprig(340, 514, 570, 222, 482, 334, 5);
  svg += renderFoliageSprig(340, 496, 282, 118, 302, 280, 5);
  svg += renderFoliageSprig(340, 496, 414, 124, 388, 280, 5);
  svg += renderFoliageSprig(340, 516, 118, 412, 210, 456, 4);
  svg += renderFoliageSprig(340, 516, 562, 418, 468, 458, 4);

  // Delicate baby's breath (Gypsophila) clouds softening the bouquet
  const gypsoClusters = [
    { sx: 340, sy: 470, tx: 282, ty: 182, buds: [[-12, -8], [9, -13], [0, 4], [-15, 7], [13, 3], [3, -20]] },
    { sx: 340, sy: 470, tx: 404, ty: 180, buds: [[-9, -11], [11, -6], [0, 5], [-12, 8], [14, 6], [-2, -19]] },
    { sx: 340, sy: 492, tx: 314, ty: 340, buds: [[-10, -7], [9, -9], [0, 4], [12, 6], [-6, 10]] },
    { sx: 340, sy: 492, tx: 458, ty: 298, buds: [[-8, -10], [10, -5], [-2, 6], [11, 8], [4, -15]] },
    { sx: 340, sy: 492, tx: 192, ty: 298, buds: [[-10, -6], [8, -10], [-3, 7], [9, 6]] }
  ];
  for (const g of gypsoClusters) {
    svg += `<path d="M ${g.sx} ${g.sy} Q ${(g.sx + g.tx) / 2} ${(g.sy + g.ty) / 2 - 12} ${g.tx} ${g.ty}" fill="none" stroke="#45634e" stroke-width="1.2" opacity="0.85"/>`;
    for (const [bx, by] of g.buds) {
      svg += `<line x1="${g.tx}" y1="${g.ty}" x2="${g.tx + bx}" y2="${g.ty + by}" stroke="#4e6e58" stroke-width="0.85"/>`;
      svg += `<circle cx="${g.tx + bx}" cy="${g.ty + by}" r="3.1" fill="#fffaf2" opacity="0.95"/>`;
      svg += `<circle cx="${g.tx + bx}" cy="${g.ty + by}" r="1.2" fill="#e0d3be"/>`;
    }
  }
  svg += `</g>`;

  // Stems converging gracefully into the parchment cone and peeking out below
  svg += `<g class="bouquet-stems" aria-hidden="true">`;
  FLOWERS.forEach((f, idx) => {
    const endX = 306 + idx * 11.5;
    const endY = 708 + (idx % 3) * 7;
    const ctrlX = (f.cx + tieX) * 0.5 + (f.cx < tieX ? -12 : 12);
    const ctrlY = (f.cy + tieY) * 0.5 + 16;
    svg += `<path d="M ${f.cx} ${f.cy + 14} Q ${fmt(ctrlX)} ${fmt(ctrlY)} ${tieX} ${tieY} L ${fmt(endX)} ${endY}" fill="none" stroke="#3c5944" stroke-width="4.5" stroke-linecap="round"/>`;
    svg += `<path d="M ${f.cx} ${f.cy + 14} Q ${fmt(ctrlX)} ${fmt(ctrlY)} ${tieX} ${tieY}" fill="none" stroke="#587d62" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>`;
  });
  svg += `</g>`;

  // Warm cream florist parchment wrap folded in overlapping pleats + flowing crimson satin bow
  svg += `
    <g class="bouquet-wrap-front" filter="url(#bq-bloomShadow)">
      <!-- Left parchment fold -->
      <path d="M 196 426 Q 272 474 340 538 L 392 674 L 278 666 Z"
            fill="url(#bq-parchmentLeft)" stroke="#f7ede1" stroke-width="1"/>
      <!-- Right overlapping parchment fold -->
      <path d="M 484 424 Q 408 474 340 538 L 288 670 L 404 676 Z"
            fill="url(#bq-parchmentRight)" stroke="#fff7ed" stroke-width="1.1"/>
      <!-- Subtle inner parchment lapel fold line -->
      <path d="M 340 538 L 314 671" fill="none" stroke="#bfa58a" stroke-width="1" opacity="0.65"/>

      <!-- Deep crimson satin ribbon waist wrap -->
      <path d="M 294 539 Q 340 551 386 539 L 383 556 Q 340 568 297 556 Z"
            fill="url(#bq-satinRibbon)" stroke="#d4485e" stroke-width="0.7"/>

      <!-- Flowing crimson satin ribbon bow loops -->
      <path d="M 340 548 C 306 522, 274 548, 304 566 C 318 574, 332 558, 340 551 Z"
            fill="url(#bq-satinRibbon)" stroke="#d94e64" stroke-width="0.75"/>
      <path d="M 340 548 C 374 522, 406 548, 376 566 C 362 574, 348 558, 340 551 Z"
            fill="url(#bq-satinRibbon)" stroke="#d94e64" stroke-width="0.75"/>

      <!-- Flowing satin ribbon tails -->
      <path d="M 336 552 C 322 586, 308 618, 294 646 L 310 642 L 316 654 C 326 622, 334 590, 341 555 Z"
            fill="url(#bq-satinRibbon)"/>
      <path d="M 344 552 C 356 588, 368 622, 384 652 L 370 646 L 363 658 C 352 624, 346 590, 339 555 Z"
            fill="url(#bq-satinRibbon)"/>

      <!-- Satin knot center -->
      <ellipse cx="340" cy="549" rx="8.5" ry="7" fill="#7a1324" stroke="#db5368" stroke-width="0.8"/>

      <!-- Clickable handwritten florist gift tag tied to the ribbon -->
      <g class="ribbon-tag-node"
         role="button"
         tabindex="0"
         aria-haspopup="dialog"
         aria-controls="dialog-ribbon"
         aria-label="Open the handwritten gift tag tucked inside the ribbon For Zaryn">
        <path d="M 346 551 Q 364 566 372 580" fill="none" stroke="#d9bc9c" stroke-width="1.3"/>
        <g transform="translate(364, 574) rotate(7)">
          <rect x="0" y="0" width="96" height="40" rx="5" fill="#fdf7ee" stroke="#d9c2a7" stroke-width="1.1"/>
          <rect x="3" y="3" width="90" height="34" rx="3.5" fill="none" stroke="#c96b7a" stroke-width="0.6" stroke-dasharray="2 2" opacity="0.6"/>
          <circle cx="10" cy="20" r="2.3" fill="#2b1d20"/>
          <text x="20" y="18" fill="#8f1b2e" font-family="'Caveat', cursive" font-size="15.5" font-weight="600">For Zaryn ♥</text>
          <text x="20" y="30" fill="#7a6258" font-family="'Lora', Georgia, serif" font-size="8.2" font-style="italic">open ribbon note</text>
        </g>
      </g>
    </g>
  `;

  // Render blooms back-to-front so center flowers layer organically over parchment & foliage
  const drawOrder = ["lavender", "sunflower", "peony", "forgetmenot", "rose", "camellia", "marigold"];

  svg += `<g class="bouquet-blooms">`;
  for (const id of drawOrder) {
    const f = FLOWERS.find((item) => item.id === id);
    if (!f) continue;

    svg += `
      <g class="bloom-node"
         data-flower-id="${f.id}"
         role="button"
         tabindex="0"
         aria-haspopup="dialog"
         aria-controls="dialog-${f.id}"
         aria-label="${f.name}, ${f.dedication}">
        <circle class="bloom-aura" cx="${f.cx}" cy="${f.cy}" r="${f.hitRadius - 4}"/>
        <circle class="bloom-hit" cx="${f.cx}" cy="${f.cy}" r="${f.hitRadius}" fill="transparent"/>
        <g class="bloom-art">
          ${renderSingleFlowerById(f.id, f.cx, f.cy, 1, "bq-")}
        </g>
      </g>
    `;
  }
  svg += `</g>`;

  return svg;
}

/*
 * ==========================================================================
 *  DIALOG & TOP-LAYER ANIMATION HELPERS (modern-web-guidance compliant)
 * ==========================================================================
 */

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 600))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

/*
 * ==========================================================================
 *  PAGE INITIALIZATION
 * ==========================================================================
 */

const STORAGE_KEY = "zaryn_bouquet_romantic_v2";

function loadReadSet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveReadSet(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // Ignore storage limits in private browsing
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const svgRoot = document.getElementById("bouquet-svg");
  const petalTrayRoot = document.getElementById("flower-tray");
  const dialogsRoot = document.getElementById("dialogs-root");
  const whisperLabel = document.getElementById("flower-whisper");
  const defaultWhisper = whisperLabel ? whisperLabel.textContent : "";

  const readStems = loadReadSet();
  const hasNativeInvoker = "commandForElement" in HTMLButtonElement.prototype;

  // 1. Render painterly bouquet
  svgRoot.innerHTML = buildBouquetSVG();

  // 2. Render delicate keepsake flower chips beneath the bouquet + stationery love-letter dialogs
  let trayHTML = "";
  let dialogsHTML = "";

  FLOWERS.forEach((f, index) => {
    const prevFlower = FLOWERS[(index - 1 + FLOWERS.length) % FLOWERS.length];
    const nextFlower = FLOWERS[(index + 1) % FLOWERS.length];
    const specPrefix = `sp-${f.id}-`;

    trayHTML += `
      <button type="button"
              class="petal-chip"
              data-flower-id="${f.id}"
              command="show-modal"
              commandfor="dialog-${f.id}">
        <span class="petal-name">${f.name}</span>
        <span class="petal-heart" aria-hidden="true">♥</span>
      </button>
    `;

    const paragraphs = f.lines.map((line) => `<p>${line}</p>`).join("");

    dialogsHTML += `
      <dialog id="dialog-${f.id}"
              class="letter-dialog"
              closedby="any"
              data-flower-id="${f.id}"
              aria-labelledby="title-${f.id}">
        <article class="stationery-sheet">
          <div class="stationery-border">
            <button type="button"
                    class="stationery-close"
                    data-close-dialog="dialog-${f.id}"
                    aria-label="Fold letter away"
                    autofocus>
              ×
            </button>

            <div class="wax-crest">
              ${renderWaxSealSVG()}
            </div>

            <header class="stationery-header">
              <div class="stationery-bloom" aria-hidden="true">
                <svg viewBox="0 0 140 140" width="68" height="68">
                  ${buildPainterlyDefs(specPrefix)}
                  ${renderSingleFlowerById(f.id, 70, 70, 0.98, specPrefix)}
                </svg>
              </div>
              <h1 id="title-${f.id}" class="stationery-title">${f.name}</h1>
              <p class="stationery-dedication">${f.dedication}</p>
            </header>

            <div class="stationery-divider" aria-hidden="true">
              <span></span><i>♥</i><span></span>
            </div>

            <div class="stationery-body">
              ${paragraphs}
            </div>

            <div class="stationery-signoff">
              <span class="signoff-label">Forever yours,</span>
              <span class="signoff-name">Renz</span>
            </div>

            <footer class="stationery-footer">
              <button type="button"
                      class="stationery-link"
                      data-switch-from="dialog-${f.id}"
                      data-switch-to="dialog-${prevFlower.id}">
                ← ${prevFlower.name}
              </button>
              <button type="button"
                      class="stationery-link"
                      data-switch-from="dialog-${f.id}"
                      data-switch-to="dialog-${nextFlower.id}">
                ${nextFlower.name} →
              </button>
            </footer>
          </div>
        </article>
      </dialog>
    `;
  });

  // Add the handwritten ribbon gift-tag note dialog too
  const ribbonParagraphs = RIBBON_CARD.lines.map((line) => `<p>${line}</p>`).join("");
  dialogsHTML += `
    <dialog id="dialog-ribbon"
            class="letter-dialog"
            closedby="any"
            data-flower-id="ribbon"
            aria-labelledby="title-ribbon">
      <article class="stationery-sheet">
        <div class="stationery-border">
          <button type="button"
                  class="stationery-close"
                  data-close-dialog="dialog-ribbon"
                  aria-label="Fold letter away"
                  autofocus>
            ×
          </button>

          <div class="wax-crest">
            ${renderWaxSealSVG()}
          </div>

          <header class="stationery-header">
            <h1 id="title-ribbon" class="stationery-title">${RIBBON_CARD.name}</h1>
            <p class="stationery-dedication">${RIBBON_CARD.dedication}</p>
          </header>

          <div class="stationery-divider" aria-hidden="true">
            <span></span><i>♥</i><span></span>
          </div>

          <div class="stationery-body">
            ${ribbonParagraphs}
          </div>

          <div class="stationery-signoff">
            <span class="signoff-label">Your Love,</span>
            <span class="signoff-name">Renz</span>
          </div>
        </div>
      </article>
    </dialog>
  `;

  petalTrayRoot.innerHTML = trayHTML;
  dialogsRoot.innerHTML = dialogsHTML;

  function syncReadUI() {
    FLOWERS.forEach((f) => {
      const isRead = readStems.has(f.id);
      const chip = petalTrayRoot.querySelector(`.petal-chip[data-flower-id="${f.id}"]`);
      const bloom = svgRoot.querySelector(`.bloom-node[data-flower-id="${f.id}"]`);
      if (chip) chip.classList.toggle("is-read", isRead);
      if (bloom) bloom.classList.toggle("is-read", isRead);
    });
  }

  function markFlowerRead(flowerId) {
    if (!flowerId || flowerId === "ribbon") return;
    readStems.add(flowerId);
    saveReadSet(readStems);
    syncReadUI();
  }

  function openDialogById(flowerId) {
    const dialog = document.getElementById(`dialog-${flowerId}`);
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    markFlowerRead(flowerId);
  }

  function setHighlight(flowerId) {
    svgRoot.classList.toggle("has-hover", Boolean(flowerId));
    svgRoot.querySelectorAll(".bloom-node").forEach((node) => {
      node.classList.toggle("is-highlighted", node.dataset.flowerId === flowerId);
    });
    petalTrayRoot.querySelectorAll(".petal-chip").forEach((chip) => {
      chip.classList.toggle("is-highlighted", chip.dataset.flowerId === flowerId);
    });

    if (whisperLabel) {
      if (flowerId) {
        const f = FLOWERS.find((item) => item.id === flowerId);
        if (f) {
          whisperLabel.textContent = `${f.name}, ${f.dedication}`;
          whisperLabel.classList.add("is-active");
        }
      } else {
        whisperLabel.textContent = defaultWhisper;
        whisperLabel.classList.remove("is-active");
      }
    }
  }

  // Interactive flower blooms inside bouquet
  svgRoot.querySelectorAll(".bloom-node").forEach((node) => {
    const id = node.dataset.flowerId;
    node.addEventListener("pointerenter", () => setHighlight(id));
    node.addEventListener("pointerleave", () => setHighlight(null));
    node.addEventListener("focus", () => {
      if (node.matches(":focus-visible")) setHighlight(id);
    });
    node.addEventListener("blur", () => setHighlight(null));
    node.addEventListener("click", () => openDialogById(id));
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDialogById(id);
      }
    });
  });

  // Clickable ribbon gift tag on the bouquet
  const ribbonTag = svgRoot.querySelector(".ribbon-tag-node");
  if (ribbonTag) {
    ribbonTag.addEventListener("pointerenter", () => {
      if (whisperLabel) {
        whisperLabel.textContent = "A note tucked inside the ribbon tap to unfold";
        whisperLabel.classList.add("is-active");
      }
    });
    ribbonTag.addEventListener("pointerleave", () => setHighlight(null));
    ribbonTag.addEventListener("click", () => openDialogById("ribbon"));
    ribbonTag.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDialogById("ribbon");
      }
    });
  }

  // Flower keepsake pills under the bouquet
  petalTrayRoot.querySelectorAll(".petal-chip").forEach((chip) => {
    const id = chip.dataset.flowerId;
    chip.addEventListener("pointerenter", () => setHighlight(id));
    chip.addEventListener("pointerleave", () => setHighlight(null));
    chip.addEventListener("focus", () => {
      if (chip.matches(":focus-visible")) setHighlight(id);
    });
    chip.addEventListener("blur", () => setHighlight(null));
    chip.addEventListener("click", () => {
      if (!hasNativeInvoker) {
        openDialogById(id);
      } else {
        markFlowerRead(id);
      }
    });
  });

  // Wire up native dialogs
  dialogsRoot.querySelectorAll("dialog.letter-dialog").forEach((dialog) => {
    const flowerId = dialog.dataset.flowerId;
    dialog.addEventListener("focusin", () => markFlowerRead(flowerId));
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = e.target === dialog && isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          closeTopLayer(dialog);
        }
        pressedOutside = false;
      });
    }
  });

  dialogsRoot.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeDialog);
      closeTopLayer(target);
    });
  });

  dialogsRoot.querySelectorAll("[data-switch-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fromDialog = document.getElementById(btn.dataset.switchFrom);
      const toDialog = document.getElementById(btn.dataset.switchTo);
      if (fromDialog && fromDialog.open) {
        fromDialog.close();
      }
      if (toDialog) {
        toDialog.showModal();
        markFlowerRead(toDialog.dataset.flowerId);
      }
    });
  });

  syncReadUI();
});
