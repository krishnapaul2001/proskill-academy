/**
 * Minimal, dependency-free ISO/IEC 18004 QR Code SVG generator (Versions 1-10, ECC Level M).
 * Supports UTF-8 byte mode for UPI payment URIs without external network requests.
 */
(function (global) {
  'use strict';

  // GF(256) with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      EXP[i] = EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGenerator(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // Version tables for ECC Level M: [totalDataCodewords, [[count, totalPerBlock, dataPerBlock], ...], alignCoords]
  const VERSIONS_M = {
    1:  { dataCap: 16,  blocks: [[1, 26, 16]], align: [] },
    2:  { dataCap: 28,  blocks: [[1, 44, 28]], align: [6, 18] },
    3:  { dataCap: 44,  blocks: [[1, 70, 44]], align: [6, 22] },
    4:  { dataCap: 64,  blocks: [[2, 50, 32]], align: [6, 26] },
    5:  { dataCap: 86,  blocks: [[2, 67, 43]], align: [6, 30] },
    6:  { dataCap: 108, blocks: [[4, 43, 27]], align: [6, 34] },
    7:  { dataCap: 124, blocks: [[4, 49, 31]], align: [6, 22, 38] },
    8:  { dataCap: 154, blocks: [[2, 60, 38], [2, 61, 39]], align: [6, 24, 42] },
    9:  { dataCap: 182, blocks: [[3, 58, 36], [2, 59, 37]], align: [6, 26, 46] },
    10: { dataCap: 216, blocks: [[4, 69, 43], [1, 70, 44]], align: [6, 28, 50] }
  };

  function pickVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const countBits = v >= 10 ? 16 : 8;
      const overheadBits = 4 + countBits;
      const neededCodewords = Math.ceil((overheadBits + byteLen * 8) / 8);
      if (neededCodewords <= VERSIONS_M[v].dataCap) return v;
    }
    return 10;
  }

  function encodeData(bytes, version) {
    const spec = VERSIONS_M[version];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    };

    const countBits = version >= 10 ? 16 : 8;
    const maxBytes = Math.floor((spec.dataCap * 8 - 4 - countBits) / 8);
    const payload = bytes.slice(0, maxBytes);

    pushBits(0b0100, 4); // Byte mode
    pushBits(payload.length, countBits);
    for (let i = 0; i < payload.length; i++) {
      pushBits(payload[i], 8);
    }

    const totalBits = spec.dataCap * 8;
    const term = Math.min(4, totalBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCodewords.push(b);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCodewords.length < spec.dataCap) {
      dataCodewords.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    // Split into RS blocks & interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const [count, totalLen, dataLen] of spec.blocks) {
      const ecLen = totalLen - dataLen;
      for (let i = 0; i < count; i++) {
        const block = dataCodewords.slice(offset, offset + dataLen);
        offset += dataLen;
        dataBlocks.push(block);
        ecBlocks.push(Array.from(rsEncode(block, ecLen)));
      }
    }

    const finalBytes = [];
    const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (const b of dataBlocks) {
        if (i < b.length) finalBytes.push(b[i]);
      }
    }
    const maxEcLen = Math.max(...ecBlocks.map((b) => b.length));
    for (let i = 0; i < maxEcLen; i++) {
      for (const b of ecBlocks) {
        if (i < b.length) finalBytes.push(b[i]);
      }
    }
    return finalBytes;
  }

  function bchFormat(ecLevelBits, maskId) {
    const data = (ecLevelBits << 3) | maskId;
    let d = data << 10;
    const poly = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((d >>> i) & 1) d ^= poly << (i - 10);
    }
    return ((data << 10) | d) ^ 0x5412;
  }

  function bchVersion(version) {
    let d = version << 12;
    const poly = 0x1f25;
    for (let i = 17; i >= 12; i--) {
      if ((d >>> i) & 1) d ^= poly << (i - 12);
    }
    return (version << 12) | d;
  }

  function createMatrix(version) {
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Int8Array(size)); // 0 empty, 1 dark, -1 light
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, dark, fn = true) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      modules[r][c] = dark ? 1 : -1;
      if (fn) isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark =
            inBox &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setMod(r, c, dark, true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0, true);
      setMod(i, 6, i % 2 === 0, true);
    }

    // Alignment patterns
    const coords = VERSIONS_M[version].align;
    for (const rCenter of coords) {
      for (const cCenter of coords) {
        const overlapsFinder =
          (rCenter <= 8 && cCenter <= 8) ||
          (rCenter <= 8 && cCenter >= size - 9) ||
          (rCenter >= size - 9 && cCenter <= 8);
        if (overlapsFinder) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setMod(rCenter + dr, cCenter + dc, dark, true);
          }
        }
      }
    }

    // Dark module + reserve format areas
    setMod(size - 8, 8, true, true);
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        isFunc[8][i] = 1;
        isFunc[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      isFunc[8][size - 1 - i] = 1;
      isFunc[size - 1 - i][8] = 1;
    }

    // Version info for >= 7
    if (version >= 7) {
      const vBits = bchVersion(version);
      for (let i = 0; i < 18; i++) {
        const dark = ((vBits >>> i) & 1) === 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setMod(r, c, dark, true);
        setMod(c, r, dark, true);
      }
    }

    return { size, modules, isFunc };
  }

  function placeData(size, modules, isFunc, codewords) {
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;

    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let colOffset = 0; colOffset < 2; colOffset++) {
          const c = right - colOffset;
          if (isFunc[r][c]) continue;
          let dark = false;
          if (bitIdx < totalBits) {
            const cw = codewords[bitIdx >> 3];
            dark = ((cw >>> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx++;
          }
          modules[r][c] = dark ? 1 : -1;
        }
      }
      upward = !upward;
    }
  }

  const MASK_FNS = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  ];

  function applyFormatAndMask(size, modules, isFunc, maskId) {
    const cloned = modules.map((row) => new Int8Array(row));
    const maskFn = MASK_FNS[maskId];

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && maskFn(r, c)) {
          cloned[r][c] = cloned[r][c] === 1 ? -1 : 1;
        }
      }
    }

    // Format info for ECC Level M (00)
    const fmt = bchFormat(0b00, maskId);
    for (let i = 0; i < 15; i++) {
      const dark = ((fmt >>> i) & 1) === 1 ? 1 : -1;
      // Copy 1: top-left finder perimeter
      if (i < 6) cloned[8][i] = dark;
      else if (i < 8) cloned[8][i + 1] = dark;
      else if (i === 8) cloned[7][8] = dark;
      else cloned[14 - i][8] = dark;

      // Copy 2: bottom-left (0..6) & top-right (7..14)
      if (i < 7) cloned[size - 1 - i][8] = dark;
      else cloned[8][size - 15 + i] = dark;
    }
    return cloned;
  }

  function penaltyScore(grid) {
    const n = grid.length;
    let score = 0;
    // Rule 1: 5+ consecutive same color in row/col
    for (let r = 0; r < n; r++) {
      let runRow = 1;
      let runCol = 1;
      for (let c = 1; c < n; c++) {
        if (grid[r][c] === grid[r][c - 1]) runRow++;
        else {
          if (runRow >= 5) score += 3 + (runRow - 5);
          runRow = 1;
        }
        if (grid[c][r] === grid[c - 1][r]) runCol++;
        else {
          if (runCol >= 5) score += 3 + (runCol - 5);
          runCol = 1;
        }
      }
      if (runRow >= 5) score += 3 + (runRow - 5);
      if (runCol >= 5) score += 3 + (runCol - 5);
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
          score += 3;
        }
      }
    }
    return score;
  }

  function renderQrSvg(text, pxSize) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const version = pickVersion(bytes.length);
    const codewords = encodeData(bytes, version);
    const { size, modules, isFunc } = createMatrix(version);
    placeData(size, modules, isFunc, codewords);

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const candidate = applyFormatAndMask(size, modules, isFunc, m);
      const s = penaltyScore(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestGrid = candidate;
      }
    }

    const quiet = 2;
    const total = size + quiet * 2;
    const rects = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (bestGrid[r][c] === 1) {
          rects.push(`<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1"/>`);
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${pxSize}" height="${pxSize}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><g fill="#0f172a">${rects.join('')}</g></svg>`;
  }

  global.SimpleQR = { renderSvg: renderQrSvg };
})(window);