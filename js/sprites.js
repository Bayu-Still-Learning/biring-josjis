(() => {
// Pure-code higher-detail pixel-art sprites (seamless edge-to-edge rendering,
// 3-tone shading, soft outlines): 3 gift boxes, "MERRY CHRISTMAS" pixel banner,
// 3 adorable bunnies, waving Santa Claus with gift sack, floating pixel hearts,
// and conditional speech bubble (hidden when recipient is empty).

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function easeOutCubic(x) {
  const c = clamp(x, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}

// Smooth pop-in scale: 0.30 -> 1.08 -> 1.00
function easePopScale(x) {
  const c = clamp(x, 0, 1);
  if (c < 0.68) {
    const p = easeOutCubic(c / 0.68);
    return 0.3 + (1.08 - 0.3) * p;
  }
  const p = (c - 0.68) / 0.32;
  const smooth = p * p * (3 - 2 * p);
  return 1.08 - 0.08 * smooth;
}

function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// ---------------------------------------------------------------------------
// 5x7 Pixel Font for "MERRY CHRISTMAS"
// ---------------------------------------------------------------------------
const PIXEL_FONT = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110','10001','10001','11110','10001','10001','11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110','10001','10001','10001','10001','10001','11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  G: ['01111', '10000', '10000', '10011', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001','10001','10001','10001','10001','10001','01110'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
};

const BANNER_GRADIENT = [
  '#fff9c9',
  '#ffe580',
  '#ffba3b',
  '#ff8024',
  '#f24b1d',
  '#da2525',
  '#b5161c',
];

// ---------------------------------------------------------------------------
// High-detail pixel-art gift boxes (3-tone shading + crisp bows + soft outline)
// ---------------------------------------------------------------------------

// Small Gold & Red Gift (16 x 16)
const PRESENT_SMALL = {
  palette: {
    O: '#1e1318',
    H: '#ff6b6b',
    R: '#e63946',
    r: '#b01e2b',
    L: '#fff1a8',
    Y: '#ffd166',
    y: '#e09f3e',
    d: '#b87424',
  },
  grid: [
    '....OO....OO....',
    '...ORRO..ORRO...',
    '...ORHROORHRO...',
    '....ORRRRRRO....',
    '..OOOOOOOOOOOO..',
    '.ORHHRRRRRRRRrO.',
    '.ORRRRRRRYYRRrO.',
    '.OOOOOOOOOOOOOO.',
    '..OLLYRRYYRRyO..',
    '..OYYRRRRYYRRO..',
    '..OYYRRRRYYRRO..',
    '..OyyRRRRyyRRO..',
    '..OyyrrrrYYrrO..',
    '..OddrrrrddrrO..',
    '..OOOOOOOOOOOO..',
    '................',
  ],
};

// Medium Center Crimson & Gold Gift (20 x 22)
const PRESENT_MED = {
  palette: {
    O: '#1b1016',
    H: '#ff6b78',
    R: '#e62e3d',
    r: '#b51927',
    s: '#820f1a',
    L: '#fff5b8',
    Y: '#ffd866',
    y: '#e6a825',
    d: '#a66e14',
  },
  grid: [
    '.....OOO....OOO.....',
    '....OYYYO..OYYYO....',
    '...OYLYYYOOYYLYYO...',
    '...OYYyYYYYYYyYYO...',
    '....OOYYYYYYYYOO....',
    '.OOOOOOOOOOOOOOOOOO.',
    'ORHHHRRRYYYYRRRRRRrO',
    'ORRRRRRRYYYYRRRRRRrO',
    'OrrrrrrrYYYYrrrrrrsO',
    '.OOOOOOOOOOOOOOOOOO.',
    '..OrrsssyyyysssssO..',
    '..ORHHRRYYYYRRRRrO..',
    '..ORHRRRYYYYRRRRrO..',
    '..ORRRRRYYYYRRRRrO..',
    '..ORRRRRYYYYRRRRrO..',
    '..ORRRRRYYYYRRRRrO..',
    '..OrrrrrYYYYrrrrrO..',
    '..OrrrrrYYYYrrrrrO..',
    '..OrrrrryyyyrrrrsO..',
    '..OsssssddddsssssO..',
    '..OOOOOOOOOOOOOOOO..',
    '....................',
  ],
};

// Right Teal & White Gift (18 x 18)
const PRESENT_TEAL = {
  palette: {
    O: '#101d21',
    H: '#7ce8df',
    T: '#45b8b0',
    t: '#2a8c86',
    s: '#1b5f5c',
    W: '#ffffff',
    w: '#d7eeec',
    g: '#9ec4c2',
  },
  grid: [
    '....OOO....OOO....',
    '...OWWWO..OWWWO...',
    '...OWwWWOOOWwWO...',
    '....OOWWWWWWO.....',
    '.OOOOOOOOOOOOOOOO.',
    'OTHHTTTWWWWTTTTTtO',
    'OTTTTTTWWWWTTTTTtO',
    'OttttttWWWWtttttsO',
    '.OOOOOOOOOOOOOOOO.',
    '..OttssggggssttsO.',
    '..OTHTTTWWTTTTttO.',
    '..OTTTTTWWTTTTttO.',
    '..OTTTTTWWTTTTttO.',
    '..OtttttWWtttttsO.',
    '..OtttttwwtttttsO.',
    '..OsssssggssssssO.',
    '..OOOOOOOOOOOOOO..',
    '..................',
  ],
};

// Far Left Royal Blue & Silver Gift (16 x 16)
const PRESENT_BLUE = {
  palette: {
    O: '#101824',
    H: '#7cc6ff',
    B: '#3b82f6',
    b: '#1d4ed8',
    s: '#1e3a8a',
    W: '#ffffff',
    w: '#dbeafe',
    g: '#93c5fd',
  },
  grid: [
    '....OO....OO....',
    '...OWWO..OWWO...',
    '...OWwWOOWwWO...',
    '....OOWWWWOO....',
    '..OOOOOOOOOOOO..',
    '.OBHHBBWWBBBBbO.',
    '.OBBBBBWWBBBBbO.',
    '.OOOOOOOOOOOOOO.',
    '..OssbbggbbssO..',
    '..OBHBBWWBBBbO..',
    '..OBBBBWWBBBbO..',
    '..OBBBBWWBBBbO..',
    '..ObbbbWWbbbsO..',
    '..ObbbbwwbbbsO..',
    '..OssssggssssO..',
    '..OOOOOOOOOOOO..',
    '................',
  ],
};

// Far Right Amethyst Purple & Gold Gift (16 x 18)
const PRESENT_PURPLE = {
  palette: {
    O: '#1e1026',
    H: '#d896ff',
    P: '#9d4edd',
    p: '#7b2cbf',
    s: '#5a189a',
    L: '#fff3b0',
    Y: '#ffd166',
    y: '#e09f3e',
  },
  grid: [
    '....OO....OO....',
    '...OYYO..OYYO...',
    '...OYLYOOYLYO...',
    '....OOYYYYOO....',
    '..OOOOOOOOOOOO..',
    '.OPHHPPYYPPPPpO.',
    '.OPPPPPYYPPPPpO.',
    '.OOOOOOOOOOOOOO.',
    '..OssppyyppssO..',
    '..OPHPPYYPPPpO..',
    '..OPPPPYYPPPpO..',
    '..OPPPPYYPPPpO..',
    '..OPPPPYYPPPpO..',
    '..OppppYYpppsO..',
    '..OppppyypppsO..',
    '..OssssyyssssO..',
    '..OOOOOOOOOOOO..',
    '................',
  ],
};

// ---------------------------------------------------------------------------
// High-detail pixel-art characters (24x28 bunnies, 28x28 Santa)
// ---------------------------------------------------------------------------

// Bunny 1 (Left): Adorable white bunny in a red Santa hat & red scarf (24 x 28)
const BUNNY_SANTA = {
  palette: {
    O: '#1b1d28', // soft dark outline
    W: '#ffffff', // bright white highlight
    w: '#e8eff7', // mid white
    s: '#c3d2e3', // cool bunny shadow
    P: '#ffb3c6', // inner ear / pink nose
    B: '#ff8fab', // rosy blush cheek
    K: '#1a1624', // dark eye
    H: '#ff6675', // red highlight
    R: '#e62e3d', // Santa hat / scarf red
    r: '#b01826', // deep red shadow
  },
  grid: [
    '....OOO..........OOO....',
    '...OWwWO..OOOO..OWwWO...',
    '...OWPWOORHHRRO.OWPWO...',
    '..OOWPWORRRRRRROOWPWO...',
    '.OWwOWWORRRRRrRROWwWO...',
    '.OwwOOWWWWWWWWWWWOWWO...',
    '..OOOWWWWWWWWWWWWWO.....',
    '...OWwwwwwwwwwwwwwO.....',
    '...OOOOOOOOOOOOOOOO.....',
    '...OWWWwwwwwwwwWWWO.....',
    '..OWWwwwwwwwwwwwwWWO....',
    '..OWwwwwwwwwwwwwwwwO....',
    '.OWwwwKWwwwwwwwKWwwwO...',
    '.OWwwwKKwwwwwwwKKwwwO...',
    '.OWwBBwwwwPPPwwwwBBwO...',
    '..OWwwwwwwwKwwwwwwwO....',
    '..OwsswwwwwwwwwwwssO....',
    '...OOORRRRRRRRRRROOO....',
    '..OORHRRRRRRRRRRRrrO....',
    '..ORRRRRRRRRRRRRRrrO....',
    '..OrrOOWwwwwwwwOOrRO....',
    '...OOOWwwwwwwwwwOrrO....',
    '...OWwwwwwwwwwwwwOO.....',
    '...OWwwswwwwwwwswO......',
    '...OWwssOwwwwwOssO......',
    '....OsssO.....OsssO.....',
    '....OOOO.......OOOO.....',
    '........................',
  ],
};

// Bunny 2 (Mid-Left): Cream bunny with tall ears, teal earmuffs & scarf (24 x 28)
const BUNNY_EARMUFF = {
  palette: {
    O: '#221c1d', // warm dark outline
    W: '#fff8ea', // bright cream highlight
    w: '#f3e5c8', // base cream
    s: '#d8c29d', // warm shadow
    P: '#ffb5c5', // inner ear / button nose
    B: '#ff96b0', // rosy cheeks
    K: '#1d1822', // eyes
    L: '#80f0e6', // teal highlight
    T: '#3ec4ba', // teal mid
    t: '#248f88', // teal shadow
  },
  grid: [
    '.....OOO......OOO.......',
    '....OWwWO....OWwWO......',
    '....OWPWO....OWPWO......',
    '....OWPWO....OWPWO......',
    '....OWPWO....OWPWO......',
    '....OWPWO....OWPWO......',
    '....OWwWOOOOOOWwWO......',
    '....OWwOTTTTTTOwWO......',
    '...OOTTTWWWWWWTTTOO.....',
    '..OTLTTWWWWWWWWTTLTO....',
    '.OTLTTWwwwwwwwwWTTLTO...',
    '.OTTTWwwwwwwwwwwWTTTO...',
    '.OTtTWwwKWwwKWwwWTtTO...',
    '.OTtTWwwKKwwKKwwWTtTO...',
    '.OTtTWwBBwPPwBBwWTtTO...',
    '..OttOWwwwwwwwwwOttO....',
    '...OOOwsswwwwsswOOO.....',
    '....OOOTTTTTTTTOOO......',
    '...OOLTTTTTTTTTTTtO.....',
    '...OTTTTTTTTTTTTttO.....',
    '...OttOOWwwwwwwOOTtO....',
    '....OOOWwwwwwwwwOttO....',
    '...OWwwwwwwwwwwwwOO.....',
    '...OWwwswwwwwwswwO......',
    '...OWwsswwwwwwsswO......',
    '....OsssOwwwwOsssO......',
    '....OOOO......OOOO......',
    '........................',
  ],
};

// Bunny 3 (Mid-Right): White bunny with tall ears, pink bow & red-pink scarf (24 x 28)
const BUNNY_BOW = {
  palette: {
    O: '#1e1824',
    W: '#ffffff',
    w: '#ecf2f8',
    s: '#c5d3e3',
    P: '#ffb3c6', // inner ear / bow highlight
    B: '#ff8fab', // blush
    K: '#1a1522', // eyes
    H: '#ff7597', // bright pink
    R: '#f23d64', // bow / scarf crimson-pink
    r: '#b81d42', // deep pink shadow
  },
  grid: [
    '.....OOO......OOO.......',
    '....OWwWO....OWwWO......',
    '....OWPWO....OWPWO......',
    '....OWPWO...OOWPWO......',
    '....OWPWO..ORHROOO......',
    '....OWPWO.ORHPRRRO......',
    '....OWwWO.ORRPPRrO......',
    '....OWwWOOORRRRrRO......',
    '...OWWWWWWWOOOOOO.......',
    '..OWWwwwwwwwwwwwWO......',
    '.OWWwwwwwwwwwwwwwwO.....',
    '.OWwwwwwwwwwwwwwwwO.....',
    '.OWwwwKWwwwwwwKWwwwO....',
    '.OWwwwKKwwwwwwKKwwwO....',
    '.OWwBBwwwwPPwwwwBBwO....',
    '..OWwwwwwwKKwwwwwwO.....',
    '..OwsswwwwwwwwwwssO.....',
    '...OOORRRRRRRRRROOO.....',
    '..OOHRRRRRRRRRRRrrO.....',
    '..ORRRRRRRRRRRRRrrO.....',
    '..OrrOOWwwwwwwOOrRO.....',
    '...OOOWwwwwwwwwOrrO.....',
    '...OWwwwwwwwwwwwOO......',
    '...OWwwswwwwwwswO.......',
    '...OWwsswwwwwwssO.......',
    '....OsssOwwwwOsssO......',
    '....OOOO......OOOO......',
    '........................',
  ],
};

// Santa Claus (Far Right): Waving arm, layered beard, belt buckle, boots & shaded gift sack (28 x 28)
const SANTA_SPRITE = {
  palette: {
    O: '#191620', // crisp dark outline
    H: '#ff6675', // red highlight
    R: '#e62e3d', // Santa suit red
    r: '#ae1624', // red shadow
    W: '#ffffff', // fluffy white fur / beard
    w: '#e2ebf4', // beard mid shadow
    s: '#bac9da', // beard deep shadow
    F: '#ffe0c8', // warm skin highlight
    f: '#f4c4a2', // skin shadow
    B: '#ff8da8', // rosy cheeks
    K: '#1a1722', // eyes / belt / boots
    k: '#363242', // boot highlight
    L: '#fff3ad', // gold buckle highlight
    Y: '#ffd166', // gold buckle
    y: '#c98e1e', // gold shadow
    T: '#48cfc5', // waving mitten teal
    t: '#26948c', // mitten shadow
    M: '#b56e3a', // gift sack highlight
    m: '#8f4f24', // gift sack mid
    d: '#633314', // gift sack shadow
  },
  grid: [
    '...........OOOOOO...........',
    '.........OORHHHRROO.........',
    '........ORHHRRRRRRRO........',
    '.......ORRRRRRRRRRRROO......',
    '......ORRRRRRRRRRRRWWWO.....',
    '.....OOWWWWWWWWWWWOWwWWO....',
    '....OWWWWWWWWWWWWWOWwWWO....',
    '....OWwwwwwwwwwwwwOOWOO.....',
    '....OOWWFFFFFFFFWWOO........',
    '....OWWFKFFFFFFKFWO.........',
    '..OOOWWFBFFBBFFBFWO.........',
    '.OTTOWWFFFFFFFFFfWO.........',
    '.OTtOWWWWWWWWWWWWWWO..OOO...',
    '.OTtOWWWWWWWWWWWWWWOOOMMMO..',
    '..OROWwwWWWWWWWWwwWOMMMMmO..',
    '..ORROwwwWWWWWWwwwOMMMmmmdO.',
    '...ORROsssWWWWsssOOMMmmmddO.',
    '....OORRRRRRRRRRROOMMmmmddO.',
    '.....ORHHRRRRRRRrOMMmmmmddO.',
    '.....OKKKKKKKKKKKOMmmmmdddO.',
    '.....OKKKLYYYKKKKOmmddddOO..',
    '.....OKKKYyyYKKKKOdddOOO....',
    '.....ORHHRRRRRRRrOOO........',
    '.....OWWWWWWWWWWWWO.........',
    '.....OWwwwwwwwwwwwO.........',
    '.....OKKkKO..OKKkKO.........',
    '.....OKKKKO..OKKKKO.........',
    '......OOOO....OOOO..........',
  ],
};

// High-detail Pixel Heart (11 x 10)
const HEART_SPRITE = {
  palette: {
    O: '#2e0b16',
    H: '#ffc2d4',
    P: '#ff668c',
    R: '#f22e56',
    r: '#b51438',
  },
  grid: [
    '.OOO...OOO.',
    'OPPPPOOPRRO',
    'OPHHPPPRRRO',
    'OPPPPRRRRRr',
    'ORRRRRRRRRr',
    '.ORRRRRRRr.',
    '..ORRRRRr..',
    '...ORRRr...',
    '....ORr....',
    '.....O.....',
  ],
};

// ---------------------------------------------------------------------------
// Seamless edge-to-edge pixel sprite renderer (ZERO gridlines / hairline gaps)
// with bottom-up frosty scanline reveal
// ---------------------------------------------------------------------------
function drawPixelSprite(ctx, sprite, cx, bottomY, scale, reveal, t) {
  if (reveal <= 0) return;
  const rows = sprite.grid.length;
  const cols = sprite.grid[0].length;
  const w = cols * scale;
  const h = rows * scale;
  const x0 = Math.round(cx - w / 2);
  const y0 = Math.round(bottomY - h);

  // Subtle glowing ground shadow
  ctx.save();
  ctx.globalAlpha = 0.34 * Math.min(1, reveal * 1.4);
  const shadowGrad = ctx.createRadialGradient(cx, bottomY + 2, 2, cx, bottomY + 2, w * 0.52);
  shadowGrad.addColorStop(0, 'rgba(92, 200, 235, 0.42)');
  shadowGrad.addColorStop(1, 'rgba(92, 200, 235, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.fillRect(x0 - 8, bottomY - 2, w + 16, 10);
  ctx.restore();

  const visibleRows = reveal * rows;
  const isRevealing = reveal < 0.995;

  // Precompute exact integer pixel edges so adjacent cells share flush boundaries
  for (let r = rows - 1; r >= 0; r--) {
    const fromBottom = rows - 1 - r;
    if (fromBottom > visibleRows) continue;

    const distToEdge = visibleRows - fromBottom;
    const isEdge = isRevealing && distToEdge < 2.2;

    const y1 = Math.floor(y0 + r * scale);
    const y2 = Math.floor(y0 + (r + 1) * scale);
    const cellH = Math.max(1, y2 - y1);

    const line = sprite.grid[r];
    for (let c = 0; c < cols; c++) {
      const key = line[c];
      if (key === '.') continue;
      const color = sprite.palette[key];
      if (!color) continue;

      const x1 = Math.floor(x0 + c * scale);
      const x2 = Math.floor(x0 + (c + 1) * scale);
      const cellW = Math.max(1, x2 - x1);

      if (isEdge) {
        ctx.fillStyle = distToEdge < 1.0 ? '#ffffff' : '#b8f4ff';
      } else {
        ctx.fillStyle = color;
      }
      ctx.fillRect(x1, y1, cellW, cellH);
    }
  }

  // Sparkling frost particles along the active reveal line
  if (isRevealing) {
    const edgeY = bottomY - visibleRows * scale;
    ctx.save();
    ctx.fillStyle = '#e6ffff';
    for (let i = 0; i < 6; i++) {
      const sx = x0 + ((i * 19 + t * 90) % w);
      const sy = edgeY + Math.sin(t * 14 + i) * 3;
      ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 20 + i * 2);
      ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
    }
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Twinkling 4-point pixel star
// ---------------------------------------------------------------------------
function drawMiniStar(ctx, cx, cy, t, phase, scaleMul = 1) {
  const pulse = 0.55 + 0.45 * Math.sin(t * 4.2 + phase);
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.translate(cx, cy);
  ctx.scale(scaleMul, scaleMul);
  ctx.fillStyle = '#fff9d6';
  ctx.fillRect(-1, -5, 2, 10);
  ctx.fillRect(-5, -1, 10, 2);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-2, -2, 4, 4);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Magic sparkle burst around character center when appearing
// ---------------------------------------------------------------------------
function drawMagicSparkleBurst(ctx, cx, cy, age, seedOffset) {
  if (age < 0 || age > 1.05) return;
  const p = age / 1.05;
  const colors = ['#fff9d6', '#ffd166', '#ffffff', '#ffecb3', '#ffe082'];
  const count = 16;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < count; k++) {
    const angle = (k / count) * Math.PI * 2 + (hash1(seedOffset + k * 3.1) - 0.5) * 0.45;
    const speed = 26 + hash1(seedOffset + k * 7.7) * 42;
    const dist = easeOutCubic(p) * speed;
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist - p * 8;

    const fade = p < 0.2 ? p / 0.2 : Math.pow(1 - (p - 0.2) / 0.8, 1.5);
    const sz = (1.6 + hash1(seedOffset + k * 11.3) * 2.2) * (1 - p * 0.45);
    ctx.globalAlpha = clamp(fade * 0.95, 0, 1);
    ctx.fillStyle = colors[k % colors.length];

    if (k % 3 === 0) {
      // Cross sparkle
      ctx.fillRect(px - sz * 1.4, py - 0.6, sz * 2.8, 1.2);
      ctx.fillRect(px - 0.6, py - sz * 1.4, 1.2, sz * 2.8);
    } else {
      ctx.beginPath();
      ctx.arc(px, py, sz * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function buildCachedSprite(img, targetHeight) {
  try {
    if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return null;
    const scaleFactor = 2; // 2x supersampling untuk HiDPI di HP agar tetap tajam & ringan di GPU
    const outH = Math.max(1, Math.round(targetHeight * scaleFactor));
    const outW = Math.max(1, Math.round(img.naturalWidth * (outH / img.naturalHeight)));
    const off = document.createElement('canvas');
    off.width = outW;
    off.height = outH;
    const octx = off.getContext('2d');
    if (!octx) return null;
    octx.imageSmoothingEnabled = false;
    octx.drawImage(img, 0, 0, outW, outH);
    return off;
  } catch (_) {
    return null;
  }
}

function initCharacterImages() {
  if (typeof window.CHARACTER_IMAGES_PATCHED !== 'undefined') return;
  window.CHARACTER_IMAGES_PATCHED = true;
  window.CHARACTER_IMAGES = [
    { src: './img/gambar1.png', image: null, spriteCanvas: null, loaded: false, retries: 0 },
    { src: './img/gambar2.png', image: null, spriteCanvas: null, loaded: false, retries: 0 },
    { src: './img/gambar3.png', image: null, spriteCanvas: null, loaded: false, retries: 0 },
    { src: './img/gambar4.png', image: null, spriteCanvas: null, loaded: false, retries: 0 },
  ];
  window.CHARACTER_TARGET_HEIGHT = 86;
  // Rasio posisi X (0..1 terhadap lebar canvas 576) dan offsetY relatif terhadap baselineY
  window.CHARACTER_POSITIONS = [
    { ratioX: 64 / 576,  x: 64,  offsetY: -102 }, // Karakter 1: bawah kiri (di kiri kado)
    { ratioX: 400 / 576, x: 400, offsetY: -102 }, // Karakter 2: bawah kanan (di kanan kado)
    { ratioX: 24 / 576,  x: 24,  offsetY: -315 }, // Karakter 3: sisi kiri tengah pohon
    { ratioX: 472 / 576, x: 472, offsetY: -315 }, // Karakter 4: sisi kanan tengah pohon
  ];

  for (const char of window.CHARACTER_IMAGES) {
    const img = new Image();
    img.decoding = 'async';
    const finalizeLoad = () => {
      char.loaded = true;
      if (!char.spriteCanvas) {
        char.spriteCanvas = buildCachedSprite(img, window.CHARACTER_TARGET_HEIGHT);
      }
      if (window.__christmasApp && typeof window.__christmasApp.rerender === 'function') {
        window.__christmasApp.rerender();
      }
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finalizeLoad).catch(finalizeLoad);
      } else {
        finalizeLoad();
      }
    };
    img.onerror = () => {
      if (char.retries < 2) {
        char.retries += 1;
        setTimeout(() => {
          img.src = `${char.src}?retry=${char.retries}`;
        }, 700 * char.retries);
      } else {
        console.warn('Gagal memuat gambar karakter:', char.src);
      }
    };
    img.src = char.src;
    char.image = img;
  }
}

// Preload keempat gambar langsung saat skrip dimuat (t = 0) agar siap sebelum t = 12.8s di GitHub Pages
initCharacterImages();

// ---------------------------------------------------------------------------
// Main Foreground Controller
// ---------------------------------------------------------------------------
window.ChristmasApp = window.ChristmasApp || {};
window.ChristmasApp.ForegroundSprites = class ForegroundSprites {
  constructor() {
    this.clickBursts = [];
  }

  // Trigger golden/white click firework burst at canvas coordinates
  spawnClickBurst(x, y, createdAt) {
    const colors = ['#fff9d6', '#ffd166', '#ffffff', '#ffb703', '#a5f3fc'];
    const particles = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const speed = 38 + Math.random() * 68;
      particles.push({
        angle,
        speed,
        size: 1.5 + Math.random() * 2.4,
        color: colors[i % colors.length],
        cross: i % 3 === 0,
      });
    }
    this.clickBursts.push({ x, y, createdAt, particles });
    if (this.clickBursts.length > 12) {
      this.clickBursts.shift();
    }
  }

  resetEffects() {
    this.clickBursts.length = 0;
  }

  drawClickBursts(ctx, t) {
    if (this.clickBursts.length === 0) return;
    const dur = 0.95;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let bi = this.clickBursts.length - 1; bi >= 0; bi--) {
      const b = this.clickBursts[bi];
      const age = t - b.createdAt;
      if (age < 0 || age > dur) {
        if (age > dur) this.clickBursts.splice(bi, 1);
        continue;
      }
      const p = age / dur;
      const easeP = easeOutCubic(p);
      const fade = p < 0.15 ? p / 0.15 : Math.pow(1 - (p - 0.15) / 0.85, 1.5);

      // Soft flash ring at tap point
      if (p < 0.45) {
        const ringR = 6 + easeOutCubic(p / 0.45) * 34;
        ctx.globalAlpha = (1 - p / 0.45) * 0.55;
        ctx.strokeStyle = '#ffe599';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(b.x, b.y, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (const pt of b.particles) {
        const px = b.x + Math.cos(pt.angle) * pt.speed * easeP;
        const py = b.y + Math.sin(pt.angle) * pt.speed * easeP + p * p * 18;
        const sz = pt.size * (1 - p * 0.45);
        ctx.globalAlpha = clamp(fade, 0, 1);
        ctx.fillStyle = pt.color;
        if (pt.cross) {
          ctx.fillRect(px - sz * 1.5, py - 0.65, sz * 3, 1.3);
          ctx.fillRect(px - 0.65, py - sz * 1.5, 1.3, sz * 3);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, sz * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  // Efek sinematik di belakang pohon: ambient glow hangat/kebiruan & bintang jatuh diagonal
  drawBackdropEffects(ctx, t, sceneH = 690, yShift = 0) {
    ctx.save();

    // 1) Aura cahaya ambient lembut di belakang bintang puncak & badan tengah pohon
    const treeGlowFade = easeOutCubic(t / 2.5);
    const pulse = 0.88 + 0.12 * Math.sin(t * 1.6);
    if (treeGlowFade > 0.01) {
      ctx.globalCompositeOperation = 'lighter';

      // Aura hangat di belakang bintang puncak
      const starX = 288;
      const starY = 192 + yShift;
      const starAura = ctx.createRadialGradient(starX, starY, 6, starX, starY, 155);
      starAura.addColorStop(0, `rgba(255, 224, 130, ${0.14 * treeGlowFade * pulse})`);
      starAura.addColorStop(0.45, `rgba(255, 175, 85, ${0.055 * treeGlowFade * pulse})`);
      starAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = starAura;
      ctx.beginPath();
      ctx.arc(starX, starY, 155, 0, Math.PI * 2);
      ctx.fill();

      // Aura emas-kebiruan redup di belakang tengah pohon
      const midX = 288;
      const midY = 400 + yShift;
      const midAura = ctx.createRadialGradient(midX, midY, 18, midX, midY, 240);
      midAura.addColorStop(0, `rgba(64, 175, 210, ${0.10 * treeGlowFade})`);
      midAura.addColorStop(0.55, `rgba(255, 200, 120, ${0.045 * treeGlowFade * pulse})`);
      midAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = midAura;
      ctx.beginPath();
      ctx.arc(midX, midY, 240, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2) Bintang jatuh diagonal cepat setiap beberapa detik di area langit
    const cycle = 4.6;
    const cycleIdx = Math.floor(t / cycle);
    const localT = t - cycleIdx * cycle;
    const streakDur = 0.72;
    if (t > 1.2 && localT >= 0.35 && localT <= 0.35 + streakDur) {
      const p = (localT - 0.35) / streakDur;
      const dir = cycleIdx % 2 === 0 ? 1 : -1;
      const startX = dir > 0 ? 60 + hash1(cycleIdx * 13.7) * 210 : 516 - hash1(cycleIdx * 13.7) * 210;
      const startY = 36 + hash1(cycleIdx * 7.3) * 145;
      const travelX = dir * 235 * easeOutCubic(p);
      const travelY = 128 * easeOutCubic(p);
      const headX = startX + travelX;
      const headY = startY + travelY;
      const tailP = Math.max(0, p - 0.34);
      const tailX = startX + dir * 235 * easeOutCubic(tailP);
      const tailY = startY + 128 * easeOutCubic(tailP);

      const alpha = p < 0.2 ? p / 0.2 : Math.pow(1 - (p - 0.2) / 0.8, 1.3);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = clamp(alpha * 0.85, 0, 1);

      const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
      grad.addColorStop(0, 'rgba(180, 230, 255, 0)');
      grad.addColorStop(0.65, 'rgba(215, 244, 255, 0.55)');
      grad.addColorStop(1, 'rgba(255, 252, 235, 1)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(headX, headY);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(headX, headY, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Pendar cahaya lantai salju (snow reflection glow) di bawah pohon & 5 kotak kado
  drawFloorGlow(ctx, t, baselineY = 654) {
    const fade = easeOutCubic(t / 1.8);
    if (fade <= 0.01) return;
    const pulse = 0.88 + 0.12 * Math.sin(t * 2.2);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(288, baselineY + 4);
    ctx.scale(2.7, 0.42);

    const grad = ctx.createRadialGradient(0, 0, 6, 0, 0, 105);
    grad.addColorStop(0, `rgba(255, 224, 145, ${0.22 * fade * pulse})`);
    grad.addColorStop(0.38, `rgba(88, 208, 228, ${0.14 * fade * pulse})`);
    grad.addColorStop(0.7, `rgba(235, 72, 98, ${0.065 * fade * pulse})`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 105, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Debu bintang / firefly emas lembut melayang di sekitar karakter & 5 kado
  drawAmbientFireflies(ctx, t, baselineY = 654) {
    const fade = easeOutCubic((t - 2.0) / 1.5);
    if (fade <= 0.01) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const count = 22;
    for (let i = 0; i < count; i++) {
      const anchorX = 52 + hash1(i * 19.3) * 472;
      const baseOffY = i % 3 === 0 ? -300 + hash1(i * 7.1) * 180 : -145 + hash1(i * 11.7) * 145;
      const rise = ((t * (10 + hash1(i * 5.3) * 12) + i * 23) % 70);
      const x = anchorX + Math.sin(t * (1.2 + hash1(i * 3.7)) + i * 1.9) * 14;
      const y = baselineY + baseOffY - rise;
      const life = Math.sin((rise / 70) * Math.PI);
      const twinkle = 0.55 + 0.45 * Math.sin(t * 4.5 + i * 2.3);
      const alpha = life * twinkle * fade * 0.72;
      if (alpha < 0.05) continue;

      const r = 1.2 + hash1(i * 29.1) * 1.3;
      ctx.globalAlpha = alpha * 0.45;
      ctx.fillStyle = '#ffd875';
      ctx.beginPath();
      ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#fff9db';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Vignette halus di tepi layar scene agar fokus mata tertuju ke tengah
  drawVignette(ctx, sceneH = 690) {
    ctx.save();
    const cx = 288;
    const cy = sceneH * 0.5;
    const outerR = Math.hypot(cx, cy) * 1.08;
    const innerR = Math.min(288, sceneH * 0.48) * 0.68;
    const vig = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(0.65, 'rgba(2, 6, 12, 0.12)');
    vig.addColorStop(1, 'rgba(1, 3, 7, 0.58)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 576, sceneH);
    ctx.restore();
  }

  drawBanner(ctx, t, yCenter = 104) {
    if (t < 8.8) return;
    // Banner dua baris: Baris 1 "MERRY CHRISTMAS", Baris 2 "biringcu🌻" (emoji pisah)
    const reveal = easeOutCubic((t - 8.8) / 2.2);
    const texts = [
      'MERRY CHRISTMAS',
      'BIRINGCU'
    ];
    const scale = 4;
    const letterGap = 1;
    const emoji = '🌻';
    // Hitung tinggi total dua baris banner
    let rows = texts.length;
    let barisH = 7 * scale;
    let gapY = 8; // jarak antar baris
    let totalH = rows * barisH + (rows - 1) * gapY;
    let startY = yCenter - totalH / 2;
    let row2Info = null;
    // Render per baris, di-center
    ctx.save();
    ctx.shadowColor = 'rgba(255, 130, 40, 0.55)';
    ctx.shadowBlur = 10;
    for (let row = 0; row < texts.length; row++) {
      const text = texts[row];
      let totalCols = 0;
      for (let i = 0; i < text.length; i++) {
        const glyph = PIXEL_FONT[text[i].toUpperCase()] || PIXEL_FONT[' '];
        totalCols += glyph[0].length + (i < text.length - 1 ? letterGap : 0);
      }
      let totalW = totalCols * scale;
      let y = Math.round(startY + row * (barisH + gapY));
      let startX = Math.round((576 - totalW) / 2);
      let maxVisibleX = startX + totalW * reveal;
      let cursorCol = 0;
      for (let i = 0; i < text.length; i++) {
        const char = text[i].toUpperCase();
        const glyph = PIXEL_FONT[char] || PIXEL_FONT[' '];
        const cols = glyph[0].length;
        for (let r = 0; r < 7; r++) {
          ctx.fillStyle = BANNER_GRADIENT[r];
          for (let c = 0; c < cols; c++) {
            if (glyph[r][c] !== '1') continue;
            const px = startX + (cursorCol + c) * scale;
            if (px > maxVisibleX) continue;
            const fade = clamp((maxVisibleX - px) / 14, 0, 1);
            ctx.globalAlpha = fade;
            ctx.fillRect(px, y + r * scale, scale - 0.35, scale - 0.35);
          }
        }
        cursorCol += cols + letterGap;
      }
      // Ukuran emoji bunga matahari disamakan tinggi huruf pixel "BIRINGCU" (7 * scale = 28px) dan sejajar vertikal
      if (row === 1) {
        const emojiSize = 7 * scale; // 28px
        const emojiX = startX + totalW + 10;
        const emojiY = y + (barisH / 2) + 1;
        const warmPulse = 0.78 + 0.22 * Math.sin(t * 2.6);

        // Cahaya hangat tipis di belakang emoji bunga matahari 🌻
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = reveal * 0.42 * warmPulse;
        const sunGlow = ctx.createRadialGradient(
          emojiX + emojiSize * 0.5,
          emojiY,
          2,
          emojiX + emojiSize * 0.5,
          emojiY,
          emojiSize * 0.95
        );
        sunGlow.addColorStop(0, 'rgba(255, 224, 110, 0.85)');
        sunGlow.addColorStop(0.6, 'rgba(255, 168, 60, 0.28)');
        sunGlow.addColorStop(1, 'rgba(255, 168, 60, 0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(emojiX + emojiSize * 0.5, emojiY, emojiSize * 0.95, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = reveal;
        ctx.shadowColor = 'rgba(255, 210, 90, 0.75)';
        ctx.shadowBlur = 12 * warmPulse;
        ctx.font = `${emojiSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(emoji, emojiX, emojiY);
        ctx.restore();
        row2Info = { startX, totalW, y, emojiX, emojiY, emojiSize };
      }
    }
    ctx.restore();

    // Shimmer sweep halus menyapu huruf banner sesekali setelah muncul penuh
    if (reveal >= 0.98) {
      const sweepPeriod = 5.0;
      const sweepLocal = (t - 11.0) % sweepPeriod;
      if (sweepLocal >= 0 && sweepLocal <= 1.25) {
        const sp = sweepLocal / 1.25;
        const sweepX = 80 + sp * 416;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createLinearGradient(sweepX - 36, startY, sweepX + 36, startY + totalH);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.5, 'rgba(255, 252, 224, 0.28)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(sweepX - 36, startY - 4, 72, totalH + 8);
        ctx.restore();
      }
    }
    // Bintang sama seperti semula, tepat mengapit banner baris pertama
    let widthBaris1 = (() => { // Panjang banner baris 1
      let totalCols = 0;
      for (let i = 0; i < texts[0].length; i++) {
        const glyph = PIXEL_FONT[texts[0][i].toUpperCase()] || PIXEL_FONT[' '];
        totalCols += glyph[0].length + (i < texts[0].length - 1 ? letterGap : 0);
      }
      return totalCols * scale;
    })();
    let x1 = Math.round((576 - widthBaris1) / 2);
    let y1 = Math.round(startY + 7 * scale / 2);
    if (reveal > 0.15) {
      drawMiniStar(ctx, x1 - 24, y1, t, 0);
    }
    if (reveal > 0.92) {
      drawMiniStar(ctx, x1 + widthBaris1 + 24, y1, t, 2.2);
    }

    // Kilauan kecil (sparkle twinkle) berkedip di sekitar banner & emoji 🌻 setelah banner selesai muncul
    if (reveal >= 0.9) {
      const twinkleFade = clamp((reveal - 0.9) / 0.1, 0, 1);
      const sparkles = [
        { x: x1 + 28, y: startY - 7, phase: 0.4, speed: 5.2 },
        { x: x1 + widthBaris1 * 0.52, y: startY - 9, phase: 1.7, speed: 4.6 },
        { x: x1 + widthBaris1 - 18, y: startY - 6, phase: 2.9, speed: 5.6 },
        row2Info ? { x: row2Info.startX - 16, y: row2Info.y + 14, phase: 3.5, speed: 4.8 } : null,
        row2Info ? { x: row2Info.emojiX + row2Info.emojiSize + 10, y: row2Info.emojiY - 9, phase: 4.1, speed: 5.8 } : null,
        row2Info ? { x: row2Info.emojiX + 8, y: row2Info.emojiY + 17, phase: 5.0, speed: 5.0 } : null,
      ];
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const sp of sparkles) {
        if (!sp) continue;
        const tw = Math.pow(0.5 + 0.5 * Math.sin(t * sp.speed + sp.phase), 3);
        if (tw < 0.08) continue;
        ctx.globalAlpha = tw * twinkleFade * 0.92;
        const r = 1.5 + tw * 3.8;
        ctx.fillStyle = '#fff9d6';
        ctx.fillRect(sp.x - r, sp.y - 0.7, r * 2, 1.4);
        ctx.fillRect(sp.x - 0.7, sp.y - r, 1.4, r * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sp.x - 1, sp.y - 1, 2, 2);
      }
      ctx.restore();
    }
  }

  drawPresents(ctx, t, baselineY = 656) {
    const rCenter = easeOutCubic((t - 0.8) / 1.3);
    const rMidLeft = easeOutCubic((t - 1.3) / 1.2);
    const rMidRight = easeOutCubic((t - 1.6) / 1.2);
    const rFarLeft = easeOutCubic((t - 1.9) / 1.2);
    const rFarRight = easeOutCubic((t - 2.2) / 1.2);

    // Pendar cahaya lantai salju di bawah kado & pohon
    this.drawFloorGlow(ctx, t, baselineY);

    // 5 kotak kado sejajar di lantai yang sama (baselineY), rata tengah di bawah pohon
    drawPixelSprite(ctx, PRESENT_BLUE, 215, baselineY, 1.75, rFarLeft, t);
    drawPixelSprite(ctx, PRESENT_SMALL, 250, baselineY, 1.75, rMidLeft, t);
    drawPixelSprite(ctx, PRESENT_MED, 288, baselineY, 1.85, rCenter, t);
    drawPixelSprite(ctx, PRESENT_TEAL, 328, baselineY, 1.8, rMidRight, t);
    drawPixelSprite(ctx, PRESENT_PURPLE, 363, baselineY, 1.75, rFarRight, t);

    // Sparkle twinkle bergantian di atas pita masing-masing kado
    const bowTips = [
      { x: 215, y: baselineY - 26, reveal: rFarLeft, phase: 0.2 },
      { x: 250, y: baselineY - 25, reveal: rMidLeft, phase: 1.5 },
      { x: 288, y: baselineY - 37, reveal: rCenter, phase: 2.8 },
      { x: 328, y: baselineY - 30, reveal: rMidRight, phase: 4.1 },
      { x: 363, y: baselineY - 29, reveal: rFarRight, phase: 5.3 },
    ];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const bow of bowTips) {
      if (bow.reveal < 0.95) continue;
      const tw = Math.pow(0.5 + 0.5 * Math.sin(t * 3.8 + bow.phase), 4);
      if (tw < 0.12) continue;
      const r = 1.6 + tw * 3.8;
      ctx.globalAlpha = tw * 0.9;
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(bow.x - r, bow.y - 0.7, r * 2, 1.4);
      ctx.fillRect(bow.x - 0.7, bow.y - r, 1.4, r * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bow.x - 1, bow.y - 1, 2, 2);
    }
    ctx.restore();
  }

  drawCharacters(ctx, t, recipient = 'josjis', baselineY = 654, sceneH = 690, canvasW = 576) {
    initCharacterImages();
    // Tahan keempat karakter hingga teks "MERRY CHRISTMAS BIRINGCU 🌻" mulai muncul (t = 8.8s)
    const BANNER_START_T = 8.8;
    const STAGGER_GAP = 0.3;
    const ENTER_DUR = 0.7;
    if (t < BANNER_START_T) return;

    ctx.imageSmoothingEnabled = false;
    const IMGS = window.CHARACTER_IMAGES;
    const targetHeight = typeof window.CHARACTER_TARGET_HEIGHT === 'number'
      ? window.CHARACTER_TARGET_HEIGHT
      : 86;

    // Fallback default slot jika CHARACTER_POSITIONS belum tersedia
    const slots = window.CHARACTER_POSITIONS || [
      { ratioX: 64 / 576,  x: 64,  offsetY: -102 },
      { ratioX: 400 / 576, x: 400, offsetY: -102 },
      { ratioX: 24 / 576,  x: 24,  offsetY: -315 },
      { ratioX: 472 / 576, x: 472, offsetY: -315 },
    ];

    const actualDrawPositions = [];

    for (let i = 0; i < IMGS.length; i++) {
      const charStart = BANNER_START_T + i * STAGGER_GAP;
      const age = t - charStart;
      if (age < 0) {
        actualDrawPositions.push(null);
        continue;
      }

      const enterP = clamp(age / ENTER_DUR, 0, 1);
      const isEntered = enterP >= 0.999;
      const fadeIn = isEntered ? 1 : Math.max(0.08, easeOutCubic(enterP));
      const popScale = isEntered ? 1 : easePopScale(enterP);
      const slideUpY = isEntered ? 0 : (1 - easeOutCubic(enterP)) * 30;

      const char = IMGS[i];
      const slot = slots[i] || { ratioX: (40 + i * 110) / 576, x: 40 + i * 110, offsetY: -102 };
      const floatBlend = isEntered ? 1 : easeOutCubic(enterP);
      const floatY = Math.sin(t * 2.5 + i) * 7 * floatBlend;
      const swayAngle = Math.sin(t * 2 + i) * 0.04 * floatBlend;

      const img = char.image;
      const isReady = Boolean(img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0);
      if (isReady) {
        if (!char.spriteCanvas) {
          char.spriteCanvas = buildCachedSprite(img, targetHeight);
        }
        const drawSource = char.spriteCanvas || img;
        const drawnHeight = targetHeight;
        const drawnWidth = img.naturalWidth * (drawnHeight / img.naturalHeight);

        // Hitung posisi X secara proporsional terhadap lebar kanvas agar selalu aman di dalam layar
        const rawX = typeof slot.ratioX === 'number' ? slot.ratioX * canvasW : slot.x;
        const clampedX = clamp(rawX, 8, canvasW - drawnWidth - 8);
        const baseY = clamp(baselineY + slot.offsetY + floatY, 8, sceneH - drawnHeight - 8);
        const drawY = clamp(baseY + slideUpY, 8, sceneH - drawnHeight - 4);
        const cx = clampedX + drawnWidth / 2;
        const cy = drawY + drawnHeight / 2;

        // 1) Halo / rim glow hangat berdenyut lembut di belakang karakter
        const haloPulse = 0.82 + 0.18 * Math.sin(t * 2.8 + i * 1.4);
        const haloRadius = Math.max(drawnWidth, drawnHeight) * 0.86 * popScale * haloPulse;
        const rimColors = [
          ['rgba(255, 240, 170, ', 'rgba(255, 190, 105, '],
          ['rgba(255, 232, 165, ', 'rgba(255, 155, 115, '],
          ['rgba(205, 245, 255, ', 'rgba(255, 222, 140, '],
          ['rgba(255, 236, 175, ', 'rgba(130, 225, 235, '],
        ];
        const rc = rimColors[i % rimColors.length];
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const haloGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, haloRadius);
        haloGrad.addColorStop(0, `${rc[0]}${0.34 * fadeIn * haloPulse})`);
        haloGrad.addColorStop(0.52, `${rc[1]}${0.14 * fadeIn * haloPulse})`);
        haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 2) Gambar karakter tajam (menggunakan offscreen spriteCanvas agar ringan & bebas bug shadowBlur di HP)
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.translate(cx, cy);
        ctx.rotate(swayAngle);
        ctx.scale(popScale, popScale);
        ctx.globalAlpha = fadeIn;
        ctx.drawImage(drawSource, -drawnWidth / 2, -drawnHeight / 2, drawnWidth, drawnHeight);
        ctx.restore();

        // 3) Ledakan partikel magic sparkle burst tepat saat karakter muncul
        drawMagicSparkleBurst(ctx, cx, cy, age, (i + 1) * 37.3);

        actualDrawPositions.push({ x: clampedX, y: drawY, drawnWidth, drawnHeight });
      } else {
        const rawX = typeof slot.ratioX === 'number' ? slot.ratioX * canvasW : slot.x;
        actualDrawPositions.push({
          x: clamp(rawX, 8, canvasW - targetHeight - 8),
          y: clamp(baselineY + slot.offsetY + floatY + slideUpY, 8, sceneH - targetHeight - 8),
          drawnWidth: targetHeight,
          drawnHeight: targetHeight,
        });
      }
    }

    // Balon ucapan "josjis" muncul ~0.4s setelah Karakter 2 (index 1) selesai pop-in
    const char2FinishT = BANNER_START_T + 1 * STAGGER_GAP + ENTER_DUR; // 9.8s
    const bubbleStartT = char2FinishT + 0.4; // 10.2s
    if (t >= bubbleStartT && actualDrawPositions.length > 1 && actualDrawPositions[1]) {
      const bubbleP = clamp((t - bubbleStartT) / 0.55, 0, 1);
      const bubbleAlpha = easeOutCubic(bubbleP);
      const bubbleScale = easePopScale(bubbleP);
      const cleanRecipient = typeof recipient === 'string' ? recipient.trim() : 'josjis';
      if (cleanRecipient.length > 0) {
        const pos = actualDrawPositions[1];
        // Jaga agar balon ucapan tidak terpotong di tepi kanan canvas + mengapung halus
        const floatSmooth = Math.sin(t * 3.1) * 2.2;
        const balonCx = clamp(pos.x + pos.drawnWidth / 2, 62, canvasW - 62);
        const balonCy = Math.max(24, pos.y - 22 + floatSmooth);
        this.drawSpeechBubble(ctx, balonCx, balonCy, cleanRecipient, bubbleAlpha, bubbleScale);
      }
    }
  }

  drawSpeechBubble(ctx, cx, cy, text, alpha, scale = 1) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.font = 'bold 13px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
    const textW = ctx.measureText(text).width;
    const padX = 14;
    const w = Math.max(64, Math.ceil(textW + padX * 2));
    const h = 28;
    const x = Math.round(-w / 2);
    const y = Math.round(-h / 2);
    const r = 8;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 3;

    ctx.fillStyle = '#f5f0e2';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Tepi border tipis yang elegan
    ctx.strokeStyle = 'rgba(214, 178, 102, 0.72)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, r);
    ctx.stroke();

    ctx.fillStyle = '#f5f0e2';
    ctx.beginPath();
    ctx.moveTo(-5, y + h - 1);
    ctx.lineTo(5, y + h - 1);
    ctx.lineTo(0, y + h + 6);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(214, 178, 102, 0.72)';
    ctx.beginPath();
    ctx.moveTo(-5, y + h);
    ctx.lineTo(0, y + h + 6);
    ctx.lineTo(5, y + h);
    ctx.stroke();

    ctx.fillStyle = '#20242c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, y + h / 2 + 0.5);
    ctx.restore();
  }
};
})();
