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
function drawMiniStar(ctx, cx, cy, t, phase) {
  const pulse = 0.55 + 0.45 * Math.sin(t * 4.2 + phase);
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#fff9d6';
  ctx.fillRect(cx - 1, cy - 5, 2, 10);
  ctx.fillRect(cx - 5, cy - 1, 10, 2);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cx - 2, cy - 2, 4, 4);
  ctx.restore();
}

function initCharacterImages() {
  if (typeof window.CHARACTER_IMAGES_PATCHED !== 'undefined') return;
  window.CHARACTER_IMAGES_PATCHED = true;
  window.CHARACTER_IMAGES = [
    { src: './img/gambar1.png', image: null, loaded: false },
    { src: './img/gambar2.png', image: null, loaded: false },
    { src: './img/gambar3.png', image: null, loaded: false },
    { src: './img/gambar4.png', image: null, loaded: false },
  ];
  window.CHARACTER_TARGET_HEIGHT = 86;
  // Variabel posisi relatif terhadap baselineY agar mudah diatur manual & responsif terhadap mode Code / Fullscreen
  window.CHARACTER_POSITIONS = [
    { x: 64,  offsetY: -102 }, // Karakter 1: bawah kiri (di kiri kado, kaki aman di atas tepi bawah)
    { x: 400, offsetY: -102 }, // Karakter 2: bawah kanan (di kanan kado, memberi ruang rapi untuk 5 kado)
    { x: 24,  offsetY: -315 }, // Karakter 3: sisi kiri tengah pohon (area kosong luar cabang pohon)
    { x: 472, offsetY: -315 }, // Karakter 4: sisi kanan tengah pohon (area kosong luar cabang pohon)
  ];
  for (const char of window.CHARACTER_IMAGES) {
    const img = new Image();
    img.onload = () => {
      char.loaded = true;
      if (window.__christmasApp && typeof window.__christmasApp.rerender === 'function') {
        window.__christmasApp.rerender();
      }
    };
    img.onerror = () => {
      console.warn('Gagal memuat gambar karakter:', char.src);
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
        ctx.save();
        ctx.globalAlpha = reveal;
        ctx.shadowBlur = 0;
        ctx.font = `${emojiSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const emojiX = startX + totalW + 10;
        const emojiY = y + (barisH / 2) + 1;
        ctx.fillText(emoji, emojiX, emojiY);
        ctx.restore();
      }
    }
    ctx.restore();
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
  }

  drawPresents(ctx, t, baselineY = 656) {
    const rCenter = easeOutCubic((t - 0.8) / 1.3);
    const rMidLeft = easeOutCubic((t - 1.3) / 1.2);
    const rMidRight = easeOutCubic((t - 1.6) / 1.2);
    const rFarLeft = easeOutCubic((t - 1.9) / 1.2);
    const rFarRight = easeOutCubic((t - 2.2) / 1.2);

    // 5 kotak kado sejajar di lantai yang sama (baselineY), rata tengah di bawah pohon
    drawPixelSprite(ctx, PRESENT_BLUE, 215, baselineY, 1.75, rFarLeft, t);
    drawPixelSprite(ctx, PRESENT_SMALL, 250, baselineY, 1.75, rMidLeft, t);
    drawPixelSprite(ctx, PRESENT_MED, 288, baselineY, 1.85, rCenter, t);
    drawPixelSprite(ctx, PRESENT_TEAL, 328, baselineY, 1.8, rMidRight, t);
    drawPixelSprite(ctx, PRESENT_PURPLE, 363, baselineY, 1.75, rFarRight, t);
  }

  drawCharacters(ctx, t, recipient = 'josjis', baselineY = 654, sceneH = 690) {
    initCharacterImages();
    if (t < 12.8) return;

    ctx.imageSmoothingEnabled = false;
    const IMGS = window.CHARACTER_IMAGES;
    const targetHeight = typeof window.CHARACTER_TARGET_HEIGHT === 'number'
      ? window.CHARACTER_TARGET_HEIGHT
      : 86;

    // Fallback default slot jika CHARACTER_POSITIONS belum tersedia
    const slots = window.CHARACTER_POSITIONS || [
      { x: 64,  offsetY: -102 },
      { x: 400, offsetY: -102 },
      { x: 24,  offsetY: -315 },
      { x: 472, offsetY: -315 },
    ];

    const fadeIn = easeOutCubic((t - 12.8) / 0.9);
    const actualDrawPositions = [];

    for (let i = 0; i < IMGS.length; i++) {
      const char = IMGS[i];
      const slot = slots[i] || { x: 40 + i * 110, offsetY: -102 };
      const floatY = Math.sin(t * 2.5 + i) * 7;
      const swayAngle = Math.sin(t * 2 + i) * 0.04;

      if (char.image && char.image.complete && char.image.naturalWidth > 0 && char.image.naturalHeight > 0) {
        const img = char.image;
        const drawnHeight = targetHeight;
        const drawnWidth = img.naturalWidth * (drawnHeight / img.naturalHeight);

        // Pastikan posisi tidak melewati batas kiri/kanan/bawah area scene aktif
        const clampedX = clamp(slot.x, 8, 576 - drawnWidth - 8);
        const rawY = baselineY + slot.offsetY + floatY;
        const clampedY = clamp(rawY, 8, sceneH - drawnHeight - 8);

        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.translate(clampedX + drawnWidth / 2, clampedY + drawnHeight / 2);
        ctx.rotate(swayAngle);

        // Soft glow di belakang karakter
        ctx.globalAlpha = 0.24 * fadeIn;
        ctx.shadowColor = '#fff6b3';
        ctx.shadowBlur = 24;
        ctx.drawImage(img, -drawnWidth / 2, -drawnHeight / 2, drawnWidth, drawnHeight);

        // Gambar utama pixel art tajam
        ctx.shadowBlur = 0;
        ctx.globalAlpha = fadeIn;
        ctx.drawImage(img, -drawnWidth / 2, -drawnHeight / 2, drawnWidth, drawnHeight);
        ctx.restore();

        actualDrawPositions.push({ x: clampedX, y: clampedY, drawnWidth, drawnHeight });
      } else {
        actualDrawPositions.push({
          x: slot.x,
          y: baselineY + slot.offsetY + floatY,
          drawnWidth: targetHeight,
          drawnHeight: targetHeight,
        });
      }
    }

    // Balon ucapan "josjis" tepat di ATAS kepala Karakter 2 (kanan bawah, index 1)
    if (t >= 17.0 && actualDrawPositions.length > 1) {
      const pop = easeOutCubic((t - 17.0) / 0.75);
      const cleanRecipient = typeof recipient === 'string' ? recipient.trim() : 'josjis';
      if (cleanRecipient.length > 0) {
        const pos = actualDrawPositions[1];
        // Jaga agar balon ucapan tidak terpotong di tepi kanan canvas (576px)
        const balonCx = clamp(pos.x + pos.drawnWidth / 2, 62, 576 - 62);
        const balonCy = Math.max(24, pos.y - 22);
        this.drawSpeechBubble(ctx, balonCx, balonCy, cleanRecipient, pop);
      }
    }
  }

  drawSpeechBubble(ctx, cx, cy, text, alpha) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 13px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
    const textW = ctx.measureText(text).width;
    const padX = 14;
    const w = Math.max(64, Math.ceil(textW + padX * 2));
    const h = 28;
    const x = Math.round(cx - w / 2);
    const y = Math.round(cy - h / 2);
    const r = 7;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 8;

    ctx.fillStyle = '#ebe6d8';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx - 5, y + h - 1);
    ctx.lineTo(cx + 5, y + h - 1);
    ctx.lineTo(cx, y + h + 6);
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#22262e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y + h / 2 + 0.5);
    ctx.restore();
  }
};
})();
