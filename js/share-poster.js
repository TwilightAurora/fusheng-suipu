/**
 * 《浮生岁谱》SNS 精致分享签绘制与导出引擎
 * 尺寸：1080 × 1440（3:4 社交黄金比例，适配小红书 / 朋友圈 / 微博 / X）
 * 核心主视觉：三折蜿蜒「岁月长河」（15 节点 S 型水墨流光长河，展示 14–15 位诗人及「今岁所在」坐标）
 * 兼容在线服务（嵌入高清古风头像）与 file:// 本地离线双击（遇跨域污染自动切换水墨篆印头像兜底）
 */
(function () {
  "use strict";

  const CANVAS_W = 1080;
  const CANVAS_H = 1440;

  const FONT_SERIF = '"Noto Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif';
  const FONT_KAI = '"Kaiti SC", "STKaiti", "KaiTi", "Noto Serif SC", serif';
  const FONT_BRUSH = '"Ma Shan Zheng", "Kaiti SC", "STKaiti", "Noto Serif SC", serif';

  const PUNCT_NO_START = new Set([
    "，", "。", "！", "？", "；", "：", "、", "”", "’", "》", "）", "】", "…", "—", ".", ",", "!", "?"
  ]);

  const PALETTES = {
    xuan: {
      bgTop: "#F6F1E5",
      bgBottom: "#E9DFC9",
      aura1: "rgba(182, 56, 39, 0.065)",
      aura2: "rgba(130, 110, 82, 0.085)",
      mountain1: "rgba(128, 114, 92, 0.08)",
      mountain2: "rgba(128, 114, 92, 0.05)",
      grain: "rgba(116, 98, 72, 0.045)",
      borderOuter: "rgba(130, 108, 78, 0.56)",
      borderInner: "rgba(130, 108, 78, 0.28)",
      cardBg: "rgba(253, 250, 243, 0.92)",
      cardBorder: "rgba(146, 122, 86, 0.36)",
      pillBg: "rgba(182, 56, 39, 0.09)",
      pillBorder: "rgba(182, 56, 39, 0.34)",
      inkPrimary: "#1F1B17",
      inkSecondary: "#52483B",
      inkMuted: "#847A6A",
      cinnabar: "#B63827",
      cinnabarGlow: "rgba(182, 56, 39, 0.22)",
      cinnabarText: "#FDF8F0",
      jade: "#2C6658",
      jadeGlow: "rgba(44, 102, 88, 0.24)",
      gold: "#9C7432",
      riverBed: "rgba(146, 124, 90, 0.14)",
      riverBank: "rgba(146, 124, 90, 0.24)",
      riverUpAura: "rgba(182, 56, 39, 0.16)",
      riverUpStart: "#C29246",
      riverUpEnd: "#B63827",
      riverDown: "rgba(132, 120, 102, 0.42)",
      ringOuter: "#B89C72",
      ringOuterUp: "#B63827",
      ringOuterDown: "rgba(154, 134, 104, 0.55)",
      ringInner: "#FAF5EA",
      silkFallback1: "#D9C7A8",
      silkFallback2: "#BCA580"
    },
    "ink-gold": {
      bgTop: "#151922",
      bgBottom: "#0C0E14",
      aura1: "rgba(217, 178, 103, 0.13)",
      aura2: "rgba(216, 82, 62, 0.08)",
      mountain1: "rgba(217, 178, 103, 0.06)",
      mountain2: "rgba(217, 178, 103, 0.035)",
      grain: "rgba(217, 178, 103, 0.035)",
      borderOuter: "rgba(217, 178, 103, 0.54)",
      borderInner: "rgba(217, 178, 103, 0.24)",
      cardBg: "rgba(28, 33, 44, 0.92)",
      cardBorder: "rgba(217, 178, 103, 0.34)",
      pillBg: "rgba(217, 178, 103, 0.13)",
      pillBorder: "rgba(217, 178, 103, 0.4)",
      inkPrimary: "#F2E7CF",
      inkSecondary: "#C5B79A",
      inkMuted: "#8B7F69",
      cinnabar: "#D8523E",
      cinnabarGlow: "rgba(217, 178, 103, 0.26)",
      cinnabarText: "#FDF8F0",
      jade: "#59AE99",
      jadeGlow: "rgba(89, 174, 153, 0.28)",
      gold: "#DDB86D",
      riverBed: "rgba(217, 178, 103, 0.09)",
      riverBank: "rgba(217, 178, 103, 0.18)",
      riverUpAura: "rgba(217, 178, 103, 0.22)",
      riverUpStart: "#D8523E",
      riverUpEnd: "#E4C076",
      riverDown: "rgba(148, 136, 114, 0.35)",
      ringOuter: "#C9A259",
      ringOuterUp: "#DDB86D",
      ringOuterDown: "rgba(166, 148, 114, 0.42)",
      ringInner: "#1B202A",
      silkFallback1: "#332E25",
      silkFallback2: "#1D1B17"
    }
  };

  // 三折 S 型「岁月长河」15 个节点坐标（相邻水平距 178px，层间距 222px，彻底避免重叠）
  const RIVER_COORDS = [
    // 第一折：少年 → 而立（左 → 右）
    { x: 184, y: 344 },
    { x: 362, y: 332 },
    { x: 540, y: 342 },
    { x: 718, y: 352 },
    { x: 896, y: 340 },
    // 第二折：不惑 → 花甲（右 → 左）
    { x: 896, y: 564 },
    { x: 718, y: 574 },
    { x: 540, y: 562 },
    { x: 362, y: 552 },
    { x: 184, y: 564 },
    // 第三折：花甲 → 耄耋（左 → 右）
    { x: 184, y: 786 },
    { x: 362, y: 774 },
    { x: 540, y: 784 },
    { x: 718, y: 794 },
    { x: 896, y: 782 }
  ];

  // 岁月长河优先展示的国民名家梯度池（纵贯 16 岁至 88 岁）
  const LANDMARK_PRIORITY = [
    "xia-wanchun",   // 16
    "wang-bo",       // 26
    "li-he",         // 26
    "nalan-xingde",  // 30
    "huang-jingren", // 34
    "yue-fei",       // 39
    "li-yu",         // 41
    "li-shangyin",   // 45
    "du-mu",         // 49
    "liu-guo",       // 52
    "tang-yin",      // 54
    "jiang-jie",     // 56
    "du-fu",         // 58
    "wang-wei",      // 60
    "li-bai",        // 61
    "tao-yuanming",  // 62
    "su-shi",        // 64
    "cao-cao",       // 65
    "xin-qiji",      // 67
    "liu-yuxi",      // 70
    "li-qingzhao",   // 71
    "bai-juyi",      // 74
    "yuan-mei",      // 82
    "lu-you",        // 85
    "zhang-xian"     // 88
  ];

  let currentBlob = null;
  let currentObjectUrl = null;
  let currentDataUrl = null;
  let activeContext = null;
  let posterTheme = "xuan";

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapChineseText(ctx, text, maxWidth, maxLines) {
    const chars = Array.from(String(text || ""));
    const lines = [];
    let current = "";

    for (let i = 0; i < chars.length; i += 1) {
      const ch = chars[i];
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        if (PUNCT_NO_START.has(ch)) {
          lines.push(test);
          current = "";
        } else {
          lines.push(current);
          current = ch;
        }
        if (maxLines && lines.length >= maxLines) {
          if (i < chars.length - 1) {
            let last = lines[lines.length - 1];
            while (last.length > 1 && ctx.measureText(last + "…").width > maxWidth) {
              last = last.slice(0, -1);
            }
            lines[lines.length - 1] = last + "…";
          }
          return lines;
        }
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return maxLines ? lines.slice(0, maxLines) : lines;
  }

  function loadImageSafe(src) {
    return new Promise((resolve) => {
      if (!src) {
        resolve(null);
        return;
      }
      const existing = document.querySelector(`img[src="${src}"]`);
      if (existing && existing.complete && existing.naturalWidth > 0) {
        resolve(existing);
        return;
      }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  /**
   * 精选 14–15 位纵贯 16→88 岁的诗人并按年龄排入 15 个「岁月长河」节点
   */
  function buildRiverStations(cmp, allPoets) {
    const byAge = allPoets.slice().sort((a, b) => a.age - b.age || a.chronologyYear - b.chronologyYear);
    const hasSameAge = cmp.sameAge.length > 0;
    const poetTargetCount = hasSameAge ? 15 : 14;

    const chosen = [];
    const seenIds = new Set();
    const seenAges = new Set();

    function addPoet(p, allowSameAge) {
      if (!p || seenIds.has(p.id) || chosen.length >= poetTargetCount) return false;
      if (!allowSameAge && seenAges.has(p.age)) return false;
      seenIds.add(p.id);
      seenAges.add(p.age);
      chosen.push(p);
      return true;
    }

    // 1. 必选锚点：卷首、卷末、同龄诗人、刚越过诗人、下一位目标诗人、共鸣诗人
    addPoet(byAge[0], true);
    addPoet(byAge[byAge.length - 1], true);
    if (cmp.sameAge.length) addPoet(cmp.sameAge[0], true);
    if (cmp.justOutlived.length) addPoet(cmp.justOutlived[cmp.justOutlived.length - 1], true);
    if (cmp.nextTargets.length) addPoet(cmp.nextTargets[0], true);
    if (cmp.featuredPoet) addPoet(cmp.featuredPoet, true);

    // 2. 从国民名家池按理想年龄梯度均匀补齐（尽量覆盖各年龄段，避免扎堆）
    const idealAges = [26, 30, 34, 39, 41, 45, 49, 52, 56, 58, 61, 64, 67, 71, 74, 82, 85];
    const landmarkPoets = LANDMARK_PRIORITY
      .map((id) => byAge.find((p) => p.id === id))
      .filter(Boolean);

    // 每次挑出与已选年龄集合距离最远的代表名家，保证长河视觉均匀铺展
    while (chosen.length < poetTargetCount) {
      let bestCandidate = null;
      let bestScore = -1;

      for (let i = 0; i < landmarkPoets.length; i += 1) {
        const cand = landmarkPoets[i];
        if (seenIds.has(cand.id)) continue;
        let minGap = Infinity;
        for (let j = 0; j < chosen.length; j += 1) {
          const g = Math.abs(cand.age - chosen[j].age);
          if (g < minGap) minGap = g;
        }
        // 给经典理想刻度加微弱偏好，同时最大化间距
        const idealBonus = idealAges.includes(cand.age) ? 0.6 : 0;
        const score = minGap + idealBonus;
        if (score > bestScore) {
          bestScore = score;
          bestCandidate = cand;
        }
      }

      if (!bestCandidate) break;
      addPoet(bestCandidate, true);
    }

    // 兜底：若仍不足目标数量则从全谱补齐
    for (let i = 0; i < byAge.length && chosen.length < poetTargetCount; i += 1) {
      addPoet(byAge[i], true);
    }

    chosen.sort((a, b) => a.age - b.age || a.chronologyYear - b.chronologyYear);

    const stations = [];
    let userStationIndex = 0;

    if (hasSameAge) {
      const sameId = cmp.sameAge[0].id;
      chosen.forEach((p, idx) => {
        const isMatch = p.id === sameId;
        if (isMatch) userStationIndex = idx;
        stations.push({
          isUserNode: false,
          isSameAgeHighlight: isMatch,
          poet: p,
          age: p.age
        });
      });
    } else {
      let inserted = false;
      chosen.forEach((p) => {
        if (!inserted && p.age > cmp.userAge) {
          userStationIndex = stations.length;
          stations.push({ isUserNode: true, age: cmp.userAge });
          inserted = true;
        }
        stations.push({
          isUserNode: false,
          isSameAgeHighlight: false,
          poet: p,
          age: p.age
        });
      });
      if (!inserted) {
        userStationIndex = stations.length;
        stations.push({ isUserNode: true, age: cmp.userAge });
      }
    }

    return { stations, userStationIndex };
  }

  /**
   * 采样三折 S 型「岁月长河」连续平滑点列（每点携带连续索引 u ∈ [0, 14]）
   */
  function sampleRiverSpline() {
    const pts = [];

    function sampleCubic(p0, c1, c2, p3, uStart, uEnd, steps) {
      for (let i = 0; i <= steps; i += 1) {
        if (pts.length > 0 && i === 0) continue;
        const t = i / steps;
        const mt = 1 - t;
        const x =
          mt * mt * mt * p0.x +
          3 * mt * mt * t * c1.x +
          3 * mt * t * t * c2.x +
          t * t * t * p3.x;
        const y =
          mt * mt * mt * p0.y +
          3 * mt * mt * t * c1.y +
          3 * mt * t * t * c2.y +
          t * t * t * p3.y;
        pts.push({ x, y, u: uStart + (uEnd - uStart) * t });
      }
    }

    // 河源引入段（左边缘轻入）
    sampleCubic(
      { x: 108, y: 348 },
      { x: 132, y: 348 },
      { x: 156, y: 344 },
      RIVER_COORDS[0],
      -0.35,
      0,
      10
    );

    // 第一折：0 -> 4（左向右边缓波）
    for (let i = 0; i < 4; i += 1) {
      const a = RIVER_COORDS[i];
      const b = RIVER_COORDS[i + 1];
      const dx = (b.x - a.x) * 0.42;
      sampleCubic(a, { x: a.x + dx, y: a.y }, { x: b.x - dx, y: b.y }, b, i, i + 1, 16);
    }

    // 右湾大回转：4 -> 5（不超出内边框 x = 1024）
    sampleCubic(
      RIVER_COORDS[4],
      { x: 1018, y: RIVER_COORDS[4].y },
      { x: 1018, y: RIVER_COORDS[5].y },
      RIVER_COORDS[5],
      4,
      5,
      28
    );

    // 第二折：5 -> 9（右向左边缓波）
    for (let i = 5; i < 9; i += 1) {
      const a = RIVER_COORDS[i];
      const b = RIVER_COORDS[i + 1];
      const dx = (b.x - a.x) * 0.42;
      sampleCubic(a, { x: a.x + dx, y: a.y }, { x: b.x - dx, y: b.y }, b, i, i + 1, 16);
    }

    // 左湾大回转：9 -> 10（不超出内边框 x = 56）
    sampleCubic(
      RIVER_COORDS[9],
      { x: 62, y: RIVER_COORDS[9].y },
      { x: 62, y: RIVER_COORDS[10].y },
      RIVER_COORDS[10],
      9,
      10,
      28
    );

    // 第三折：10 -> 14（左向右边缓波）
    for (let i = 10; i < 14; i += 1) {
      const a = RIVER_COORDS[i];
      const b = RIVER_COORDS[i + 1];
      const dx = (b.x - a.x) * 0.42;
      sampleCubic(a, { x: a.x + dx, y: a.y }, { x: b.x - dx, y: b.y }, b, i, i + 1, 16);
    }

    // 河尾淡出段（流向远方）
    sampleCubic(
      RIVER_COORDS[14],
      { x: 924, y: 782 },
      { x: 948, y: 778 },
      { x: 974, y: 778 },
      14,
      14.35,
      10
    );

    return pts;
  }

  function strokePointSlice(ctx, pts) {
    if (pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i += 1) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();
  }

  function drawCornerFret(ctx, x, y, dx, dy, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y + dy * 28);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * 28, y);
    ctx.moveTo(x + dx * 10, y + dy * 22);
    ctx.lineTo(x + dx * 10, y + dy * 10);
    ctx.lineTo(x + dx * 22, y + dy * 10);
    ctx.stroke();
    ctx.restore();
  }

  function drawVerticalSeal(ctx, x, y, w, h, chars, bgColor, textColor, angleRad) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(angleRad || 0);
    drawRoundedRect(ctx, -w / 2, -h / 2, w, h, 6);
    ctx.fillStyle = bgColor;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,248,238,0.45)";
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, 4);
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.font = `700 ${Math.floor(w * 0.56)}px ${FONT_SERIF}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const list = Array.from(chars);
    const step = (h - 14) / list.length;
    list.forEach((ch, idx) => {
      const cy = -h / 2 + 7 + step * (idx + 0.5);
      ctx.fillText(ch, 0, cy);
    });
    ctx.restore();
  }

  function drawCircularPortrait(ctx, img, poet, cx, cy, radius, palette, allowImages, opts) {
    const options = opts || {};
    const ringColor = options.ringColor || palette.ringOuter;
    const isMuted = Boolean(options.muted);

    ctx.save();
    if (options.haloColor) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 12, 0, Math.PI * 2);
      ctx.fillStyle = options.haloColor;
      ctx.fill();
    }

    // 外圈微线
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 5.5, 0, Math.PI * 2);
    ctx.strokeStyle = palette.borderInner;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 衬底圆环
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 2.5, 0, Math.PI * 2);
    ctx.fillStyle = palette.ringInner;
    ctx.fill();
    ctx.strokeStyle = ringColor;
    ctx.lineWidth = options.ringWidth || 2.5;
    ctx.stroke();

    // 圆形裁切内容
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 0.8, 0, Math.PI * 2);
    ctx.clip();

    if (isMuted) {
      ctx.globalAlpha = 0.74;
    }

    if (allowImages && img) {
      const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
      const sx = ((img.naturalWidth || img.width) - side) / 2;
      const sy = ((img.naturalHeight || img.height) - side) / 2;
      ctx.drawImage(img, sx, sy, side, side, cx - radius, cy - radius, radius * 2, radius * 2);
    } else {
      const grad = ctx.createRadialGradient(cx, cy - radius * 0.2, 4, cx, cy, radius);
      grad.addColorStop(0, palette.silkFallback1);
      grad.addColorStop(1, palette.silkFallback2);
      ctx.fillStyle = grad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      ctx.fillStyle = palette.cinnabar;
      ctx.font = `700 ${Math.floor(radius * 0.92)}px ${FONT_BRUSH}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(poet.name.slice(0, 1), cx, cy + 2);
    }
    ctx.restore();
  }

  function buildHeaderPillText(cmp, tone, rank) {
    const { userAge, sameAge, justOutlived, nextTargets } = cmp;
    const join = (arr) => arr.map((p) => p.name).join("、");

    if (tone === "classical") {
      if (sameAge.length) return `今岁春秋 ${userAge} 载 · 恰与${join(sameAge)}同齿`;
      if (userAge < 16) return `芳华方盛 ${userAge} 载 · 大好韶光皆在君前`;
      if (userAge > 88) return `寿登耄耋 ${userAge} 载 · 既逾张先之寿，松鹤长春`;
      return `今岁春秋 ${userAge} 载 · 近逾${join(justOutlived)}，照见古人风月`;
    }

    if (tone === "gamified") {
      return `今岁 Lv.${userAge} · ${rank.title}`;
    }

    // 默认 humorous（温情反差，无任何人数/百分比字样）
    if (sameAge.length) {
      return `今岁 ${userAge} 周岁 · 恰与${join(sameAge)}同龄，替前贤多看人间春色`;
    }
    if (userAge < 16) {
      return `今岁 ${userAge} 周岁 · 青春方盛，距${join(nextTargets)}尚余 ${16 - userAge} 年`;
    }
    if (userAge > 88) {
      return `今岁 ${userAge} 周岁 · 越尽岁月长河，连张先亦已留在身后`;
    }
    return `今岁 ${userAge} 周岁 · 刚把${join(justOutlived)}留在身后，距${join(nextTargets)}尚余 ${nextTargets[0].age - userAge} 年`;
  }

  /**
   * 绘制 1080×1440 三折蜿蜒「岁月长河」高清花笺海报
   */
  async function renderPosterToCanvas(canvas, options) {
    const { cmp, poets, theme, tone, rank, allowImages } = options;
    const palette = PALETTES[theme] || PALETTES.xuan;
    const ctx = canvas.getContext("2d");

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;

    // 1. 选出 15 个岁月长河节点并预加载头像
    const { stations, userStationIndex } = buildRiverStations(cmp, poets);
    const neededPoets = [cmp.featuredPoet];
    stations.forEach((st) => {
      if (st.poet) neededPoets.push(st.poet);
    });

    const imageMap = new Map();
    if (allowImages) {
      await Promise.all(
        neededPoets.map(async (p) => {
          if (!p || imageMap.has(p.id)) return;
          const img = await loadImageSafe(p.portrait);
          imageMap.set(p.id, img);
        })
      );
    }

    // 2. 宣纸 / 暗夜墨金渐变背景 + 远山 + 纸纹
    const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    bgGrad.addColorStop(0, palette.bgTop);
    bgGrad.addColorStop(1, palette.bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    const auraTop = ctx.createRadialGradient(CANVAS_W * 0.5, 175, 20, CANVAS_W * 0.5, 175, 520);
    auraTop.addColorStop(0, palette.aura1);
    auraTop.addColorStop(1, "transparent");
    ctx.fillStyle = auraTop;
    ctx.fillRect(0, 0, CANVAS_W, 700);

    const auraLow = ctx.createRadialGradient(CANVAS_W * 0.25, 1140, 20, CANVAS_W * 0.25, 1140, 500);
    auraLow.addColorStop(0, palette.aura2);
    auraLow.addColorStop(1, "transparent");
    ctx.fillStyle = auraLow;
    ctx.fillRect(0, 640, CANVAS_W, 800);

    // 底部淡墨远山
    ctx.save();
    ctx.fillStyle = palette.mountain1;
    ctx.beginPath();
    ctx.moveTo(0, CANVAS_H);
    ctx.lineTo(0, 1265);
    ctx.bezierCurveTo(220, 1190, 410, 1300, 640, 1245);
    ctx.bezierCurveTo(830, 1200, 960, 1275, CANVAS_W, 1230);
    ctx.lineTo(CANVAS_W, CANVAS_H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = palette.mountain2;
    ctx.beginPath();
    ctx.moveTo(0, CANVAS_H);
    ctx.lineTo(0, 1310);
    ctx.bezierCurveTo(300, 1265, 580, 1335, 860, 1270);
    ctx.bezierCurveTo(960, 1250, 1020, 1290, CANVAS_W, 1280);
    ctx.lineTo(CANVAS_W, CANVAS_H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 细密手工宣纸纤维质感
    ctx.save();
    ctx.fillStyle = palette.grain;
    let seed = 1337;
    for (let i = 0; i < 420; i += 1) {
      seed = (seed * 16807) % 2147483647;
      const gx = seed % CANVAS_W;
      seed = (seed * 16807) % 2147483647;
      const gy = seed % CANVAS_H;
      const gw = (seed % 3) + 1;
      ctx.fillRect(gx, gy, gw, 1.4);
    }
    ctx.restore();

    // 3. 双层古典边栏与四角回纹
    ctx.strokeStyle = palette.borderOuter;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(42, 42, CANVAS_W - 84, CANVAS_H - 84);
    ctx.strokeStyle = palette.borderInner;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(56, 56, CANVAS_W - 112, CANVAS_H - 112);

    drawCornerFret(ctx, 42, 42, 1, 1, palette.borderOuter);
    drawCornerFret(ctx, CANVAS_W - 42, 42, -1, 1, palette.borderOuter);
    drawCornerFret(ctx, 42, CANVAS_H - 42, 1, -1, palette.borderOuter);
    drawCornerFret(ctx, CANVAS_W - 42, CANVAS_H - 42, -1, -1, palette.borderOuter);

    // 4. 精炼卷首区（y = 86..242）
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = palette.inkMuted;
    ctx.font = `400 20px ${FONT_SERIF}`;
    ctx.fillText("先 秦 至 清  ·  历 代 诗 词 名 家 享 年 卷", CANVAS_W / 2, 94);

    ctx.fillStyle = theme === "ink-gold" ? palette.gold : palette.inkPrimary;
    ctx.font = `400 74px ${FONT_BRUSH}`;
    ctx.fillText("浮 生 岁 谱", CANVAS_W / 2 - 22, 160);

    drawVerticalSeal(
      ctx,
      CANVAS_W / 2 + 168,
      120,
      38,
      62,
      "观岁",
      palette.cinnabar,
      palette.cinnabarText,
      -0.07
    );

    // 无量化数字的诗意副标胶囊
    const pillText = buildHeaderPillText(cmp, tone, rank);
    ctx.font = `600 22px ${FONT_SERIF}`;
    const pillW = Math.min(896, ctx.measureText(pillText).width + 52);
    drawRoundedRect(ctx, (CANVAS_W - pillW) / 2, 200, pillW, 42, 21);
    ctx.fillStyle = palette.pillBg;
    ctx.fill();
    ctx.strokeStyle = palette.pillBorder;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = theme === "ink-gold" ? palette.gold : palette.cinnabar;
    ctx.fillText(pillText, CANVAS_W / 2, 222);

    // 5. 「岁 月 长 河」小节题签（y = 268）
    ctx.strokeStyle = palette.borderInner;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(116, 268);
    ctx.lineTo(356, 268);
    ctx.moveTo(724, 268);
    ctx.lineTo(964, 268);
    ctx.stroke();
    ctx.fillStyle = palette.inkMuted;
    ctx.font = `600 19px ${FONT_SERIF}`;
    ctx.fillText("❖  岁 月 长 河 · 少 年 至 耄 耋  ❖", CANVAS_W / 2, 268);

    // 6. 绘制三折蜿蜒 S 型「岁月长河」水带
    const splinePts = sampleRiverSpline();
    const upstreamPts = splinePts.filter((p) => p.u <= userStationIndex);
    const downstreamPts = splinePts.filter((p) => p.u >= userStationIndex);

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // 全河宽幅水墨烟波底带
    ctx.strokeStyle = palette.riverBed;
    ctx.lineWidth = 38;
    strokePointSlice(ctx, splinePts);

    // 细河岸波纹虚线
    ctx.strokeStyle = palette.riverBank;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([10, 10]);
    strokePointSlice(ctx, splinePts);
    ctx.setLineDash([]);

    // 下游淡墨烟波河脉（尚未追平的前方岁月）
    if (downstreamPts.length >= 2) {
      ctx.strokeStyle = palette.riverDown;
      ctx.lineWidth = 5;
      strokePointSlice(ctx, downstreamPts);
    }

    // 上游朱砂鎏金流光河脉（你已走过的人间岁月）
    if (upstreamPts.length >= 2) {
      ctx.strokeStyle = palette.riverUpAura;
      ctx.lineWidth = 22;
      strokePointSlice(ctx, upstreamPts);

      const riverGrad = ctx.createLinearGradient(140, 320, 920, 820);
      riverGrad.addColorStop(0, palette.riverUpStart);
      riverGrad.addColorStop(1, palette.riverUpEnd);
      ctx.strokeStyle = riverGrad;
      ctx.lineWidth = 7.5;
      strokePointSlice(ctx, upstreamPts);
    }
    ctx.restore();

    // 河湾微弱水流方向指示（右湾向下、左湾向下）
    ctx.save();
    ctx.fillStyle = palette.inkMuted;
    ctx.font = `600 18px ${FONT_SERIF}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("▾", 988, 452);
    ctx.fillText("▾", 92, 675);
    ctx.restore();

    // 7. 绘制 15 个河畔诗人 / 「今岁所在」发光坐标节点
    stations.forEach((st, idx) => {
      const pos = RIVER_COORDS[idx];
      if (!pos) return;
      const cx = pos.x;
      const cy = pos.y;

      if (st.isUserNode) {
        // 独立「今岁所在」双环岁印发光节点
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 56, 0, Math.PI * 2);
        ctx.fillStyle = palette.cinnabarGlow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 46, 0, Math.PI * 2);
        ctx.strokeStyle = theme === "ink-gold" ? palette.gold : palette.cinnabar;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(cx, cy, 39, 0, Math.PI * 2);
        ctx.fillStyle = theme === "ink-gold" ? palette.gold : palette.cinnabar;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.strokeStyle = theme === "ink-gold" ? "rgba(20,18,14,0.38)" : "rgba(253,248,240,0.45)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const innerTextColor = theme === "ink-gold" ? "#14120E" : "#FDF8F0";
        ctx.fillStyle = innerTextColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `600 16px ${FONT_SERIF}`;
        ctx.fillText("今岁", cx, cy - 12);
        ctx.font = `700 24px ${FONT_SERIF}`;
        ctx.fillText(`${st.age}岁`, cx, cy + 12);

        // 下方醒目落标胶囊
        const tag = "✦ 今岁所在";
        ctx.font = `700 18px ${FONT_SERIF}`;
        const tagW = ctx.measureText(tag).width + 22;
        drawRoundedRect(ctx, cx - tagW / 2, cy + 50, tagW, 28, 14);
        ctx.fillStyle = theme === "ink-gold" ? palette.gold : palette.cinnabar;
        ctx.fill();
        ctx.fillStyle = innerTextColor;
        ctx.fillText(tag, cx, cy + 64);
        ctx.restore();
        return;
      }

      const poet = st.poet;
      const isOutlived = poet.age < cmp.userAge;
      const isSame = st.isSameAgeHighlight;

      drawCircularPortrait(ctx, imageMap.get(poet.id), poet, cx, cy, 38, palette, allowImages, {
        ringColor: isSame ? palette.jade : isOutlived ? palette.ringOuterUp : palette.ringOuterDown,
        ringWidth: isSame ? 3.5 : isOutlived ? 2.6 : 1.8,
        haloColor: isSame ? palette.jadeGlow : null,
        muted: !isOutlived && !isSame
      });

      // 同龄节点顶部皇冠角标
      if (isSame) {
        ctx.save();
        const crownText = `✦ 今岁同龄 · ${cmp.userAge}岁`;
        ctx.font = `700 16px ${FONT_SERIF}`;
        const cw = ctx.measureText(crownText).width + 20;
        drawRoundedRect(ctx, cx - cw / 2, cy - 66, cw, 24, 12);
        ctx.fillStyle = palette.jade;
        ctx.fill();
        ctx.fillStyle = "#F4FBF8";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(crownText, cx, cy - 54);
        ctx.restore();
      }

      // 姓名与享年标签
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isSame || isOutlived ? palette.inkPrimary : palette.inkSecondary;
      ctx.font = `${isSame || isOutlived ? "700" : "600"} 21px ${FONT_SERIF}`;
      ctx.fillText(poet.name, cx, cy + 57);

      ctx.fillStyle = isSame
        ? palette.jade
        : isOutlived
          ? (theme === "ink-gold" ? palette.gold : palette.cinnabar)
          : palette.inkMuted;
      ctx.font = `600 16px ${FONT_SERIF}`;
      ctx.fillText(`${poet.age}岁`, cx, cy + 80);
      ctx.restore();
    });

    // 长河图例小字（y = 906）
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `400 17px ${FONT_SERIF}`;
    ctx.fillStyle = palette.inkMuted;
    ctx.fillText("上游流光：年齿已越之诗家    ·    下游烟波：尚在前方之高寿前贤", CANVAS_W / 2, 912);
    ctx.restore();

    // 8. 「此岁共鸣 · 岁月中继站」主引文卡（y = 950..1248）
    const boxX = 92;
    const boxY = 950;
    const boxW = CANVAS_W - 184;
    const boxH = 294;

    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 18);
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    drawRoundedRect(ctx, boxX + 8, boxY + 8, boxW - 16, boxH - 16, 12);
    ctx.strokeStyle = palette.borderInner;
    ctx.lineWidth = 1;
    ctx.stroke();

    const featured = cmp.featuredPoet;
    const relationLabel =
      cmp.featuredRelation === "same"
        ? `❖ 此岁共鸣 · 恰与${featured.name}同龄`
        : cmp.featuredRelation === "all-cleared"
          ? `❖ 此岁共鸣 · 致敬寿星${featured.name}`
          : cmp.featuredRelation === "just-outlived"
            ? `❖ 此岁共鸣 · 刚逾${featured.name} ${cmp.userAge - featured.age} 载`
            : `❖ 此岁共鸣 · 距${featured.name}尚余 ${featured.age - cmp.userAge} 载`;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = palette.gold;
    ctx.font = `600 21px ${FONT_SERIF}`;
    ctx.fillText(relationLabel, boxX + 34, boxY + 42);

    drawCircularPortrait(ctx, imageMap.get(featured.id), featured, boxX + 124, boxY + 168, 72, palette, allowImages);

    const quoteX = boxX + 232;
    const quoteMaxW = boxW - 266;
    ctx.fillStyle = palette.inkPrimary;
    ctx.font = `400 35px ${FONT_KAI}`;
    const qText = `“${featured.resonanceQuote.text}”`;
    const qLines = wrapChineseText(ctx, qText, quoteMaxW, 3);
    const qStartY = qLines.length === 1 ? boxY + 150 : qLines.length === 2 ? boxY + 130 : boxY + 110;
    qLines.forEach((line, idx) => {
      ctx.fillText(line, quoteX, qStartY + idx * 48);
    });

    ctx.fillStyle = palette.inkMuted;
    ctx.font = `400 21px ${FONT_SERIF}`;
    const citeY = Math.min(boxY + boxH - 40, qStartY + qLines.length * 48 + 18);
    ctx.fillText(
      `—— ${featured.dynasty} · ${featured.name}（享年 ${featured.age} 岁）${featured.resonanceQuote.work}`,
      quoteX,
      citeY
    );

    // 9. 卷尾落款与双闲章
    ctx.strokeStyle = palette.borderInner;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(92, 1286);
    ctx.lineTo(CANVAS_W - 92, 1286);
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = palette.inkSecondary;
    ctx.font = `600 23px ${FONT_SERIF}`;
    ctx.fillText("《浮生岁谱》· 岁月长河，照见古人风月", 100, 1326);

    ctx.fillStyle = palette.inkMuted;
    ctx.font = `400 18px ${FONT_SERIF}`;
    ctx.fillText("按现代周岁（卒年减生年）比对 · 节选历代诗词名家", 100, 1358);

    const idleSealText = cmp.userAge >= 75 ? "松鹤长春" : cmp.userAge >= 40 ? "诗酒年华" : "惜取韶光";
    drawVerticalSeal(
      ctx,
      CANVAS_W - 144,
      1298,
      42,
      74,
      idleSealText.slice(0, 2),
      palette.cinnabar,
      palette.cinnabarText,
      0.04
    );
    drawVerticalSeal(
      ctx,
      CANVAS_W - 196,
      1304,
      42,
      68,
      idleSealText.slice(2, 4),
      palette.gold,
      theme === "ink-gold" ? "#14120E" : "#FDF8F0",
      -0.05
    );
  }

  function exportCanvas(canvas) {
    return new Promise((resolve, reject) => {
      try {
        const dataUrl = canvas.toDataURL("image/png");
        if (typeof canvas.toBlob === "function") {
          canvas.toBlob((blob) => {
            resolve({ blob, dataUrl });
          }, "image/png");
        } else {
          resolve({ blob: null, dataUrl });
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  async function generateAndPreview() {
    if (!activeContext) return;

    const modal = document.getElementById("share-modal");
    const canvas = document.getElementById("share-canvas");
    const previewImg = document.getElementById("share-preview-img");
    const loadingEl = document.getElementById("share-loading");
    const nativeBtn = document.getElementById("share-native-btn");
    if (!modal || !canvas || !previewImg) return;

    loadingEl.classList.remove("is-hidden");
    previewImg.classList.add("is-hidden");

    modal.querySelectorAll("[data-poster-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.posterTheme === posterTheme);
    });

    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 1200))
      ]);
    }

    const renderOpts = {
      cmp: activeContext.cmp,
      poets: activeContext.poets,
      theme: posterTheme,
      tone: activeContext.tone,
      rank: activeContext.rank,
      allowImages: true
    };

    let exported = null;
    try {
      await renderPosterToCanvas(canvas, renderOpts);
      exported = await exportCanvas(canvas);
    } catch (_securityErr) {
      await renderPosterToCanvas(canvas, Object.assign({}, renderOpts, { allowImages: false }));
      exported = await exportCanvas(canvas);
    }

    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }

    currentBlob = exported.blob;
    currentDataUrl = exported.dataUrl;

    if (currentBlob) {
      currentObjectUrl = URL.createObjectURL(currentBlob);
      previewImg.src = currentObjectUrl;
    } else {
      previewImg.src = currentDataUrl;
    }

    loadingEl.classList.add("is-hidden");
    previewImg.classList.remove("is-hidden");

    if (nativeBtn) {
      nativeBtn.textContent = canUseNativeFileShare() ? "系统分享" : "复制图片";
    }
  }

  function canUseNativeFileShare() {
    if (!currentBlob || !navigator.share || !navigator.canShare || typeof File === "undefined") {
      return false;
    }
    try {
      const testFile = new File([currentBlob], "fusheng-suipu.png", { type: "image/png" });
      return navigator.canShare({ files: [testFile] });
    } catch (_err) {
      return false;
    }
  }

  function downloadPoster(notify) {
    if (!activeContext || (!currentObjectUrl && !currentDataUrl)) return;
    const filename = `浮生岁谱-${activeContext.cmp.userAge}岁-岁月长河.png`;
    const link = document.createElement("a");
    link.href = currentObjectUrl || currentDataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (notify) notify(`已开始保存「${filename}」`);
  }

  async function shareOrCopyPoster(notify) {
    if (!activeContext || !currentBlob) {
      downloadPoster(notify);
      return;
    }

    const filename = `浮生岁谱-${activeContext.cmp.userAge}岁-岁月长河.png`;
    const shareTitle = `《浮生岁谱》· ${activeContext.cmp.userAge} 岁的我，在岁月长河中照见古人风月`;

    if (canUseNativeFileShare()) {
      try {
        const file = new File([currentBlob], filename, { type: "image/png" });
        await navigator.share({
          title: shareTitle,
          text: `${shareTitle} —— 来看看你的年龄正与哪些千古诗家相逢`,
          files: [file]
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    if (navigator.clipboard && typeof navigator.clipboard.write === "function" && typeof ClipboardItem !== "undefined") {
      try {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": currentBlob })]);
        if (notify) notify("高清「岁月长河」分享签已复制到剪贴板，可直接粘贴发送");
        return;
      } catch (_err) {
        // 剪贴板不可用时回退下载
      }
    }

    downloadPoster(notify);
  }

  function closeModal() {
    const modal = document.getElementById("share-modal");
    if (!modal) return;
    modal.classList.add("is-hidden");
    document.body.style.overflow = "";
  }

  function bindModalOnce(notify) {
    const modal = document.getElementById("share-modal");
    if (!modal || modal.dataset.bound === "1") return;
    modal.dataset.bound = "1";

    const closeBtn = document.getElementById("share-close");
    const backdrop = document.getElementById("share-backdrop");
    const downloadBtn = document.getElementById("share-download-btn");
    const nativeBtn = document.getElementById("share-native-btn");

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);
    if (downloadBtn) downloadBtn.addEventListener("click", () => downloadPoster(notify));
    if (nativeBtn) nativeBtn.addEventListener("click", () => shareOrCopyPoster(notify));

    modal.querySelectorAll("[data-poster-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTheme = btn.dataset.posterTheme;
        if (nextTheme === posterTheme) return;
        posterTheme = nextTheme;
        generateAndPreview();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("is-hidden")) {
        closeModal();
      }
    });
  }

  window.SharePoster = {
    open(ctx) {
      activeContext = ctx;
      posterTheme = ctx.theme === "ink-gold" ? "ink-gold" : "xuan";
      bindModalOnce(ctx.notify);

      const modal = document.getElementById("share-modal");
      if (!modal) return;
      modal.classList.remove("is-hidden");
      document.body.style.overflow = "hidden";
      generateAndPreview();
    },
    close: closeModal
  };
})();
