/* ==========================================================================
   PHẦN NỘI DUNG CÓ THỂ CHỈNH SỬA (SỬA TẠI ĐÂY)
   Bạn chỉ cần thay đổi các giá trị bên trong CONFIG là trang web tự cập nhật.
   ========================================================================== */
const CONFIG = {
  // Tiêu đề trên tab trình duyệt
  tieuDeTrang: "Merry Christmas • Thiệp Giáng sinh",

  // Dòng chữ lớn hiển thị phía trên cây thông
  tieuDeChinh: "Merry Christmas",

  // Tên hiển thị tạo thành từng tầng của cây thông (ví dụ: "Nguyễn Thị Thu Thảo")
  ten: "BH duc manh",

  // Danh sách màu sắc đèn nhấp nháy của cây thông
  mauCay: ["#40eaff", "#ff629e", "#ffbf32", "#35ef97", "#b58cff", "#ff7655"],

  // Tốc độ đổi màu cây thông (tính bằng mili-giây, 2000 = 2 giây)
  tocDoDoiMau: 2000,

  // Chữ hiển thị trên nút mở thiệp và nút mở quà
  nutMoThiep: "Mở thiệp",
  nutMoQua: "Mở quà",

  // Tiêu đề bên trong bức thư
  tieuDeThu: "Merry Christmas",

  // Nội dung bức thư Giáng sinh (có thể xuống dòng thoải mái bên trong dấu `...`)
  thu: `Em có nhận ra tên mình trên cây thông không? Anh đã để dành từng chữ một, để khi cây sáng lên, điều đầu tiên em nhìn thấy là tên em giữa một trời tuyết rơi.

Nếu tối nay được đi dạo cùng em, anh sẽ chọn con đường có nhiều đèn nhất. Mình ghé mua hai ly ca cao nóng, chụp vài tấm hình rồi đi thật chậm để được ở cạnh nhau lâu hơn một chút.

Anh mong những ngày sắp tới, em sẽ ngủ ngon hơn, cười nhiều hơn và đừng giữ những chuyện buồn cho riêng mình. Hôm nào thấy mệt, em cứ gọi cho anh nhé. Chẳng cần nghĩ xem phải kể từ đâu, anh vẫn sẽ nghe.

Giáng sinh vui vẻ, cục dàng của anh! Còn một món quà nhỏ đang chờ em dưới lá thư này đấy.`,

  // Chữ ký ở cuối bức thư
  kyTen: "Thương em, Heo",

  // Các dòng lời chúc rơi xuống khi nhấn "Mở quà"
  chuRoi: [
    "Merry Christmas!",
    "Thương em!",
    "Noel ấm áp",
    "Cười thật nhiều nhé",
    "Bình an bên em"
  ],

  // Lời chúc in hoa căn giữa hiển thị ở dải dưới khi ấn "Mở quà" / bấm hộp quà
  loiChucDuoi: [
    "ANH YÊU EM NHIỀU LẮM NGƯỜI BẠN ĐỜI CỦA ANH"
  ],

  // Danh sách ảnh rơi khi nhấn "Mở quà" (lấy từ thư mục image/)
  anh: [
    "image/anh1.jpg",
    "image/anh2.jpg",
    "image/anh3.jpg",
    "image/anh4.jpg",
    "image/anh5.jpg",
    "image/anh6.jpg",
    "image/anh7.jpg",
    "image/anh8.jpg",
    "image/anh9.jpg"
  ],

  // Đường dẫn file nhạc nền MP3 (phát ngay khi click/chạm vào màn hình)
  nhacNen: "giangsinh1.mp3",

  // Âm lượng nhạc nền (từ 0.0 đến 1.0)
  amLuongNhac: 0.8,

  // Tự động lặp lại nhạc khi hết bài (true = có lặp, false = phát 1 lần)
  lapLaiNhac: true,

  // Mật độ rơi của ảnh và chữ khi mở quà
  soLuongRoiToiDa: 38,  // Số ảnh & chữ tối đa cùng lúc trên màn hình
  tocDoTaoRoi: 500,     // Thời gian sinh thêm ảnh/chữ mới (ms, số nhỏ hơn = rơi nhiều hơn)

  // Ảnh nền tùy chỉnh (để trống "" để dùng ảnh nền đêm Giáng sinh mặc định,
  // hoặc nhập đường dẫn ảnh khác ví dụ: "image/anh1.jpg")
  hinhNen: ""
};

/* ==========================================================================
   PHẦN XỬ LÝ LOGIC (KHÔNG CẦN SỬA NẾU KHÔNG THAY ĐỔI TÍNH NĂNG)
   ========================================================================== */
const el = id => document.getElementById(id);
const svgNode = tag => document.createElementNS('http://www.w3.org/2000/svg', tag);

document.title = CONFIG.tieuDeTrang || document.title;
if (el('mainTitle') && CONFIG.tieuDeChinh) el('mainTitle').textContent = CONFIG.tieuDeChinh;
if (el('hello') && CONFIG.tieuDeThu) el('hello').textContent = CONFIG.tieuDeThu;
if (el('openLabel') && CONFIG.nutMoThiep) el('openLabel').textContent = CONFIG.nutMoThiep;
if (el('giftLabel') && CONFIG.nutMoQua) el('giftLabel').textContent = CONFIG.nutMoQua;
if (CONFIG.hinhNen) {
  document.body.style.setProperty('--bg', `url("${CONFIG.hinhNen}")`);
}

const nameText = CONFIG.ten.trim().replace(/\s+/gu, ' ').normalize('NFC') || "Noel";
el('pine').setAttribute('aria-label', 'Cây thông ' + nameText);
el('letter').textContent = CONFIG.thu;
el('signature').textContent = CONFIG.kyTen;

if (Array.isArray(CONFIG.anh)) {
  CONFIG.anh.filter(Boolean).forEach(src => {
    const preload = new Image();
    preload.src = src;
  });
}

// ===== PHÁT NHẠC MP3 KHI CLICK / CHẠM VÀO MÀN HÌNH =====
const bgMusic = el('bgMusic');
let musicStarted = false;
let musicStarting = false;

if (bgMusic && CONFIG.nhacNen) {
  bgMusic.src = CONFIG.nhacNen;
  bgMusic.loop = CONFIG.lapLaiNhac !== false;
  bgMusic.volume = Math.max(0, Math.min(1, CONFIG.amLuongNhac ?? 0.8));

  const startMusicOnInteraction = () => {
    if (musicStarted || musicStarting) return;
    musicStarting = true;
    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          musicStarted = true;
          musicStarting = false;
          document.removeEventListener('pointerdown', startMusicOnInteraction, true);
          document.removeEventListener('click', startMusicOnInteraction, true);
          document.removeEventListener('keydown', startMusicOnInteraction, true);
        })
        .catch(() => {
          musicStarting = false;
        });
    } else {
      musicStarted = true;
      musicStarting = false;
    }
  };

  document.addEventListener('pointerdown', startMusicOnInteraction, true);
  document.addEventListener('click', startMusicOnInteraction, true);
  document.addEventListener('keydown', startMusicOnInteraction, true);
}

// ===== VẼ CÂY THÔNG TỪ TÊN + DÂY ĐÈN + QUẢ CHÂU + TIA LẤP LÁNH =====
async function buildTree() {
  try {
    const treeFont = getComputedStyle(el('words')).fontFamily || 'Charm';
    await Promise.race([
      document.fonts.load(`700 24px ${treeFont}`, nameText),
      new Promise(resolve => setTimeout(resolve, 1500))
    ]);
  } catch {}

  const letters = typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(nameText), part => part.segment)
    : Array.from(nameText);

  const labels = letters.flatMap((ch, i) => ch.trim() ? [letters.slice(i).join('')] : []);
  const rows = labels.length;
  const size = 24;
  const gap = Math.max(29, 290 / Math.max(1, rows - 1));
  const top = 85;
  const bottom = top + gap * (rows - 1);
  const base = bottom + 18;
  const height = base + 57;

  const words = el('words');
  const pine = el('pine');
  const outline = el('outline');
  const ornaments = el('ornaments');
  const garlands = el('garlands');
  const sparkles = el('sparkles');
  const halo = el('pineHalo');
  const starGlow = el('starGlow');

  if (ornaments) ornaments.replaceChildren();
  if (garlands) garlands.replaceChildren();
  if (sparkles) sparkles.replaceChildren();

  const lines = labels.map((label, i) => {
    const line = svgNode('text');
    line.textContent = label;
    line.setAttribute('y', bottom - i * gap);
    line.style.fontSize = size + 'px';
    line.style.animationDelay = (2.1 + i * Math.min(0.19, 4 / rows)) + 's';
    words.append(line);
    return line;
  });

  const widths = lines.map(line => line.getComputedTextLength() / 2);
  const half = Math.max(height * 0.39, widths[0] + Math.min(100, 55 + rows * 1.8));
  const width = 2 * (half + 13);

  pine.setAttribute('viewBox', [-width / 2, 0, width, height].join(' '));
  pine.style.width = '98vw';
  pine.style.height = 'min(' + Math.min(68, 49 + rows) + 'dvh,' + (98 * height / width) + 'vw)';

  if (halo) {
    halo.setAttribute('cy', String(base * 0.56));
    halo.setAttribute('rx', String(half * 0.96));
    halo.setAttribute('ry', String(base * 0.55));
  }

  if (starGlow) {
    starGlow.setAttribute('cy', '34');
    starGlow.setAttribute('r', String(Math.max(48, half * 0.28)));
  }

  outline.children[0].setAttribute('d', `M${-half} ${base} Q0 ${base + 11} ${half} ${base}`);
  outline.children[1].setAttribute('d', `M-8 ${base + 8}v30h16v-30`);

  const count = Math.max(8, Math.round((base - 62) / 36));
  const step = (base - 62) / (count - 1 + 0.72);
  const branches = [];
  const ornamentPalette = ['#ff3b5c', '#ffd166', '#38bdf8', '#34d399', '#c084fc', '#fb923c'];

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const y = 62 + i * step;
    const span = 20 + 33 * t;
    let x = 16 + (half - 53 - 16) * t;
    widths.forEach((w, k) => {
      const lineY = bottom - k * gap;
      if (lineY >= y - 7 && lineY - 24 <= y + step) x = Math.max(x, w + 10);
    });
    branches.push({ x, y, span });
  }

  for (let i = 0; i < count; i++) {
    const { x, y, span } = branches[i];

    if (garlands && i < count - 1) {
      const next = branches[i + 1];
      const gy1 = y + step * 0.55;
      const gy2 = next.y + step * 0.35;
      const gx = Math.min(half * 0.78, Math.max(24, (x + span) * 0.85));
      const strand = svgNode('path');
      strand.setAttribute('class', 'garland-strand');
      strand.setAttribute(
        'd',
        `M${-gx} ${gy1} Q0 ${((gy1 + gy2) / 2) + 12} ${gx} ${gy2}`
      );
      strand.style.animationDelay = (-i * 0.35) + 's';
      garlands.append(strand);
    }

    for (const sign of [-1, 1]) {
      const branch = svgNode('path');
      branch.setAttribute('class', 'edge branch');
      branch.setAttribute('pathLength', '1');
      branch.setAttribute('d', `M${sign * x} ${y} q${sign * span * 0.4} ${step * 0.58} ${sign * span} ${step * 0.72}`);
      branch.style.animationDelay = (1.4 * i / (count - 1)) + 's';
      outline.append(branch);

      const dot = svgNode('circle');
      dot.setAttribute('cx', sign * (x + span));
      dot.setAttribute('cy', y + step * 0.72 + 4);
      dot.setAttribute('r', 4.2);
      dot.style.animationDelay = -(i % 4) * 0.46 + 's';
      el('bulbs').append(dot);

      if (ornaments && i > 0 && i < count - 1) {
        const ox = sign * (x + span * 0.52);
        const oy = y + step * 0.46;
        const rOrb = i % 2 === 0 ? 4.2 : 3.5;
        const color = ornamentPalette[(i * 2 + (sign > 0 ? 1 : 0)) % ornamentPalette.length];

        const gOrb = svgNode('g');
        gOrb.setAttribute('class', 'orb-group');
        gOrb.style.animationDelay = (i * 0.28 + (sign > 0 ? 0.55 : 0)) + 's';

        const cap = svgNode('rect');
        cap.setAttribute('x', String(ox - 1.4));
        cap.setAttribute('y', String(oy - rOrb - 2));
        cap.setAttribute('width', '2.8');
        cap.setAttribute('height', '2.2');
        cap.setAttribute('fill', '#ffe082');

        const orb = svgNode('circle');
        orb.setAttribute('cx', String(ox));
        orb.setAttribute('cy', String(oy));
        orb.setAttribute('r', String(rOrb));
        orb.setAttribute('fill', color);
        orb.setAttribute('stroke', '#fff8e7');
        orb.setAttribute('stroke-width', '0.85');

        const shine = svgNode('circle');
        shine.setAttribute('cx', String(ox - rOrb * 0.32));
        shine.setAttribute('cy', String(oy - rOrb * 0.32));
        shine.setAttribute('r', String(Math.max(0.9, rOrb * 0.28)));
        shine.setAttribute('fill', '#ffffff');
        shine.setAttribute('opacity', '0.88');

        gOrb.append(cap, orb, shine);
        ornaments.append(gOrb);
      }
    }
  }

  if (sparkles) {
    const sparklePoints = [
      { x: -38, y: 22, s: 0.75, d: 0 },
      { x: 40, y: 26, s: 0.85, d: 0.5 },
      { x: -half * 0.65, y: base * 0.35, s: 0.7, d: 0.9 },
      { x: half * 0.68, y: base * 0.42, s: 0.8, d: 1.3 },
      { x: -half * 0.48, y: base * 0.75, s: 0.65, d: 1.6 },
      { x: half * 0.5, y: base * 0.78, s: 0.72, d: 0.3 }
    ];

    sparklePoints.forEach(pt => {
      const sp = svgNode('path');
      sp.setAttribute('class', 'sparkle-star');
      sp.setAttribute('fill', '#fff5c0');
      sp.setAttribute('d', 'M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z');
      sp.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) scale(${pt.s})`);
      sp.style.animationDelay = pt.d + 's';
      sparkles.append(sp);
    });
  }

  el('words').lastChild.onanimationend = () => {
    document.body.classList.add('lit');
    el('open').disabled = false;
    let shade = 0;
    const colors = CONFIG.mauCay && CONFIG.mauCay.length ? CONFIG.mauCay : ['#40eaff'];
    setInterval(() => {
      shade = (shade + 1) % colors.length;
      el('pine').style.setProperty('--tone', colors[shade]);
    }, CONFIG.tocDoDoiMau || 2000);
  };
}
buildTree();

// ===== HỘP THƯ / THIỆP =====
const modal = el('mail');
el('open').onclick = () => {
  modal.showModal();
  modal.scrollTop = 0;
};
el('close').onclick = () => modal.close();

// ===== HIỆU ỨNG SAO ĐÊM & TUYẾT RƠI CANVAS =====
const canvas = el('snow');
const ctx = canvas.getContext('2d');
const flakes = Array.from({ length: 950 }, (_, i) => ({
  x: Math.random(),
  y: Math.random(),
  r: 0.45 + Math.random() ** 2 * 2.2,
  ice: i % 25 === 0,
  phase: Math.random() * 6.28
}));

const stars = Array.from({ length: 55 }, () => ({
  x: Math.random(),
  y: Math.random() * 0.72,
  r: 0.6 + Math.random() * 1.4,
  phase: Math.random() * 6.28
}));

function resize() {
  const d = Math.min(devicePixelRatio, 2);
  canvas.width = innerWidth * d;
  canvas.height = innerHeight * d;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
resize();
window.addEventListener('resize', resize);

const ice = new Path2D();
for (let i = 0; i < 6; i++) {
  const a = i * Math.PI / 3;
  const c = Math.cos(a);
  const s = Math.sin(a);
  ice.moveTo(0, 0);
  ice.lineTo(c * 10, s * 10);
  for (const k of [-3, 3]) {
    ice.moveTo(c * 5, s * 5);
    ice.lineTo(c * 8 - s * k, s * 8 + c * k);
  }
}

function snow(t) {
  const w = innerWidth;
  const h = innerHeight;
  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < stars.length; i++) {
    const st = stars[i];
    const alpha = 0.2 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.002 + st.phase));
    ctx.fillStyle = `rgba(255, 248, 220, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'white';
  ctx.strokeStyle = '#d3f8ff';
  ctx.lineCap = 'round';
  const count = Math.min(flakes.length, Math.round(245 + w * h / 2200));

  for (let i = 0; i < count; i++) {
    const { x, y, r, phase, ice: frozen } = flakes[i];
    const px = x * (w + 52) - 26 + 24 * Math.sin(t * 0.00055 + phase);
    const py = (y * (h + 48) + t * (0.023 + r * 0.024)) % (h + 48) - 24;

    if (frozen) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(phase + t * 0.00038);
      const size = 0.6 + r * 0.36;
      ctx.scale(size, size);
      ctx.lineWidth = 1.25;
      ctx.globalAlpha = 0.68 + 0.2 * Math.sin(t * 0.002 + phase);
      ctx.shadowColor = '#74d9ff';
      ctx.shadowBlur = 5;
      ctx.stroke(ice);
      ctx.restore();
    } else {
      ctx.globalAlpha = 0.24 + r * 0.18;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  requestAnimationFrame(snow);
}
requestAnimationFrame(snow);

// ===== MƯA ẢNH & LỜI CHÚC 3D XOAY 360° =====
let timer;
let zoom = 1;
let pinch = null;
let rotX = 0;
let rotY = 0;
const rain = el('rain');
const rainStage = el('rainStage');
const rainOverlay = el('rainOverlay');
const giftWishes = el('giftWishes');
const giftWishesList = el('giftWishesList');
const closeWishes = el('closeWishes');
let heldSource = null;
let heldClone = null;
let sceneDrag = null;
let overlayDrag = null;

function applyStageRotation() {
  rainStage.style.setProperty('--rx', rotX.toFixed(2) + 'deg');
  rainStage.style.setProperty('--ry', rotY.toFixed(2) + 'deg');
}

function resetStageRotation() {
  rotX = 0;
  rotY = 0;
  applyStageRotation();
}

function releaseItem() {
  if (heldSource) {
    heldSource.classList.remove('is-inspecting');
    heldSource.setAttribute('aria-pressed', 'false');
    heldSource = null;
  }
  heldClone = null;
  overlayDrag = null;
  rainOverlay.replaceChildren();
  rainOverlay.hidden = true;
}

function inspectItem(item) {
  if (!item || !rainStage.contains(item)) return;
  const previous = heldSource;
  releaseItem();
  if (item === previous) return;

  heldSource = item;
  item.classList.add('is-inspecting');
  item.setAttribute('aria-pressed', 'true');

  const clone = item.cloneNode(true);
  clone.className = 'held';
  clone.removeAttribute('style');
  clone.style.setProperty('--angle', '0deg');
  clone.draggable = false;
  heldClone = clone;

  rainOverlay.replaceChildren(clone);
  rainOverlay.hidden = false;
}

function renderGiftWishesBanner(wishes) {
  if (!giftWishes || !giftWishesList) return;
  giftWishesList.replaceChildren();
  if (!wishes.length) {
    giftWishes.hidden = true;
    return;
  }
  wishes.forEach((text, idx) => {
    const span = document.createElement('span');
    span.className = 'wish-pill';
    span.textContent = text;
    span.style.animationDelay = (idx * 0.07) + 's';
    giftWishesList.append(span);
  });
  giftWishes.hidden = false;
}

if (closeWishes && giftWishes) {
  closeWishes.onclick = e => {
    e.stopPropagation();
    giftWishes.hidden = true;
  };
}

window.addEventListener('pointerdown', e => {
  if (!canZoom() || !rainOverlay.hidden) return;
  if (!e.isPrimary || e.button !== 0 || pinch) return;
  if (e.target.closest('button, dialog, #giftWishes')) return;

  const targetItem = e.target.closest('#rainStage > *');
  sceneDrag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    rx: rotX,
    ry: rotY,
    item: targetItem,
    moved: false
  };
});

window.addEventListener('pointermove', e => {
  if (!sceneDrag || sceneDrag.id !== e.pointerId) return;
  const dx = e.clientX - sceneDrag.x;
  const dy = e.clientY - sceneDrag.y;
  if (!sceneDrag.moved && Math.hypot(dx, dy) > 6) {
    sceneDrag.moved = true;
    rainStage.classList.add('dragging');
    document.body.classList.add('is-dragging');
  }
  if (sceneDrag.moved) {
    const spinScale = 360 / Math.min(540, Math.max(280, innerWidth * 0.85));
    rotY = sceneDrag.ry + dx * spinScale;
    rotX = Math.max(-75, Math.min(75, sceneDrag.rx - dy * 0.35));
    applyStageRotation();
  }
});

window.addEventListener('pointerup', e => {
  if (!sceneDrag || sceneDrag.id !== e.pointerId) return;
  const { moved, item } = sceneDrag;
  sceneDrag = null;
  rainStage.classList.remove('dragging');
  document.body.classList.remove('is-dragging');
  if (!moved && !pinch && item) {
    inspectItem(item);
  }
});

window.addEventListener('pointercancel', () => {
  sceneDrag = null;
  rainStage.classList.remove('dragging');
  document.body.classList.remove('is-dragging');
});

rainOverlay.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0 || pinch || !heldClone) {
    overlayDrag = null;
    return;
  }
  rainOverlay.setPointerCapture(e.pointerId);
  overlayDrag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    angle: parseFloat(heldClone.style.getPropertyValue('--angle')) || 0,
    moved: false
  };
});

rainOverlay.addEventListener('pointermove', e => {
  if (!overlayDrag || overlayDrag.id !== e.pointerId || !heldClone) return;
  const dx = e.clientX - overlayDrag.x;
  const dy = e.clientY - overlayDrag.y;
  if (!overlayDrag.moved && Math.hypot(dx, dy) > 6) overlayDrag.moved = true;
  if (overlayDrag.moved) {
    const nextAngle = overlayDrag.angle + dx * 360 / Math.min(320, innerWidth * 0.7);
    heldClone.style.setProperty('--angle', nextAngle.toFixed(1) + 'deg');
  }
});

rainOverlay.addEventListener('pointerup', e => {
  if (!overlayDrag || overlayDrag.id !== e.pointerId) return;
  const moved = overlayDrag.moved;
  overlayDrag = null;
  if (!moved && !pinch) releaseItem();
});

rainOverlay.addEventListener('pointercancel', () => {
  overlayDrag = null;
});

rainStage.addEventListener('click', e => {
  if (e.detail === 0) inspectItem(e.target.closest('#rainStage > *'));
});

rainStage.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (!e.repeat) inspectItem(e.target.closest('#rainStage > *'));
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (heldClone) releaseItem();
    else if (giftWishes && !giftWishes.hidden) giftWishes.hidden = true;
    else resetStageRotation();
  }
});

function canZoom() {
  return document.body.classList.contains('playing') && !modal.open;
}

function setZoom(value) {
  zoom = Math.max(0.5, Math.min(2.5, value));
  rain.style.setProperty('--zoom', zoom);
}

window.addEventListener('wheel', e => {
  if (!canZoom() || !e.deltaY) return;
  e.preventDefault();
  const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
  setZoom(zoom * Math.exp(-Math.max(-0.35, Math.min(0.35, delta * (e.ctrlKey ? 0.009 : 0.0018)))));
}, { passive: false });

function distance([a, b]) {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function startPinch(e) {
  pinch = null;
  if (!canZoom() || e.touches.length !== 2) return;
  e.preventDefault();
  sceneDrag = null;
  overlayDrag = null;
  pinch = { gap: Math.max(1, distance(e.touches)), zoom };
}

window.addEventListener('touchstart', startPinch, { passive: false });
window.addEventListener('touchmove', e => {
  if (!pinch || !canZoom() || e.touches.length !== 2) return;
  e.preventDefault();
  setZoom(pinch.zoom * distance(e.touches) / pinch.gap);
}, { passive: false });

for (const type of ['touchend', 'touchcancel']) {
  window.addEventListener(type, () => {
    pinch = null;
  });
}

function triggerGiftRain() {
  if (modal.open) modal.close();
  clearInterval(timer);
  releaseItem();
  resetStageRotation();
  rainStage.replaceChildren();
  document.body.classList.add('playing');

  const photos = Array.isArray(CONFIG.anh) ? CONFIG.anh.filter(Boolean) : [];
  const wishes = Array.isArray(CONFIG.chuRoi) ? CONFIG.chuRoi.filter(Boolean) : [];
  const bottomWishes = Array.isArray(CONFIG.loiChucDuoi) && CONFIG.loiChucDuoi.length
    ? CONFIG.loiChucDuoi.filter(Boolean)
    : wishes;
  renderGiftWishesBanner(bottomWishes);
  if (!photos.length && !wishes.length) return;

  let i = 0;
  let photoIdx = 0;
  let textIdx = 0;
  const zones = [];

  function photoPath() {
    if (!zones.length) zones.push(0, 1, 2);
    const zone = zones.splice(Math.floor(Math.random() * zones.length), 1)[0];
    const margin = Math.min(15, Math.max(6, 4400 / innerWidth));
    const center = margin + (zone + Math.random()) * (100 - 2 * margin) / 3;
    const drift = (Math.random() * 2 - 1) * Math.min(10, center - margin, 100 - margin - center);
    return [center - drift, 2 * drift];
  }

  const maxItems = CONFIG.soLuongRoiToiDa || 38;
  const baseInterval = CONFIG.tocDoTaoRoi || 500;

  function drop(forceWish = false) {
    if (document.hidden || modal.open || rainStage.childElementCount >= maxItems) return;

    let isPhoto = false;
    if (!forceWish) {
      if (photos.length && wishes.length) isPhoto = [0, 3].includes(i % 4);
      else if (photos.length) isPhoto = true;
    }

    const item = document.createElement(isPhoto ? 'img' : 'b');
    if (isPhoto) {
      item.onerror = () => item.remove();
      item.src = photos[photoIdx % photos.length];
      item.alt = 'Kỷ niệm Giáng sinh';
      photoIdx++;
    } else {
      item.textContent = wishes[textIdx % wishes.length];
      textIdx++;
    }

    const left = i % 2 === 0;
    const side = innerWidth < 650 ? 25 : 10 + Math.random() * 14;
    const [start, travel] = isPhoto
      ? photoPath()
      : [left ? side : 100 - side, (left ? 1 : -1) * (4 + Math.random() * 9)];

    const baseTilt = isPhoto ? (Math.random() * 8 - 4) : (Math.random() * 6 - 3);
    const swingAngle = isPhoto ? (6 + Math.random() * 5) : (3.5 + Math.random() * 3.5);
    const swayX = isPhoto ? (14 + Math.random() * 16) : (10 + Math.random() * 14);
    const depthZ = (Math.random() * 2 - 1) * 240;
    const itemRotY = (Math.random() * 2 - 1) * 14;
    const fallDur = isPhoto ? (9.8 + Math.random() * 1.8) : (9.4 + Math.random() * 1.8);
    const swayDur = 3.2 + Math.random() * 1.8;

    item.style.left = start + '%';
    item.style.setProperty('--x', travel + 'vw');
    item.style.setProperty('--z', depthZ.toFixed(1) + 'px');
    item.style.setProperty('--ry-item', itemRotY.toFixed(1) + 'deg');
    item.style.setProperty('--r1', (baseTilt - swingAngle).toFixed(1) + 'deg');
    item.style.setProperty('--r2', (baseTilt + swingAngle).toFixed(1) + 'deg');
    item.style.setProperty('--sway', swayX.toFixed(1) + 'px');
    item.style.setProperty('--fall-dur', fallDur.toFixed(2) + 's');
    item.style.setProperty('--sway-dur', swayDur.toFixed(2) + 's');
    item.style.setProperty('--sway-delay', (-Math.random() * swayDur).toFixed(2) + 's');
    item.draggable = false;
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-pressed', 'false');

    item.addEventListener('animationend', e => {
      if (e.animationName === 'drift') item.remove();
    });
    rainStage.append(item);
    i++;
  }

  if (wishes.length) {
    drop(true);
    drop(true);
  }
  drop();
  setTimeout(drop, 220);
  timer = setInterval(drop, innerWidth < 650 ? Math.round(baseInterval * 1.3) : baseInterval);
}

el('gift').onclick = triggerGiftRain;

document.querySelectorAll('#village use[href="#box"], #village use[href="#stack"]').forEach(boxEl => {
  boxEl.addEventListener('click', e => {
    if (!document.body.classList.contains('lit')) return;
    e.stopPropagation();
    triggerGiftRain();
  });
});