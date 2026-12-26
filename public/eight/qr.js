// Minimal self-contained ISO/IEC 18004 QR Code encoder (Byte mode, EC Level M, Versions 1-6).
// Zero external dependencies or services. CC0.
(() => {
  "use strict";

  // GF(256) with primitive polynomial 0x11d (x^8 + x^4 + x^3 + x^2 + 1)
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  function rsGenPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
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

  function rsEncode(data, ecCount) {
    const gen = rsGenPoly(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecCount - 1; j++) rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
      rem[ecCount - 1] = gfMul(gen[ecCount], factor);
    }
    return rem;
  }

  // Version 1..6 specs for Error Correction Level M:
  // [version, size, totalDataBytes, blocks, dataPerBlock, ecPerBlock, alignmentCenters]
  const VERSIONS = [
    [1, 21, 16, 1, 16, 10, []],
    [2, 25, 28, 1, 28, 16, [6, 18]],
    [3, 29, 44, 1, 44, 26, [6, 22]],
    [4, 33, 64, 2, 32, 18, [6, 26]],
    [5, 37, 86, 2, 43, 24, [6, 30]],
    [6, 41, 108, 4, 27, 16, [6, 34]]
  ];

  // Format information BCH(15,5) for EC level M (00) + mask (0..7), XOR 0x5412
  function formatBits(mask) {
    const data = mask & 7; // EC level M is 0b00
    let rem = data << 10;
    for (let i = 4; i >= 0; i--) {
      if (rem & (1 << (i + 10))) rem ^= 0x537 << i;
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  const MASK_FN = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  ];

  function encodeBytes(text) {
    const raw = new TextEncoder().encode(text);
    // Byte mode overhead: 4 bits mode + 8 bits count + up to 4 bits terminator = 2 bytes minimum
    const spec = VERSIONS.find((v) => raw.length + 2 <= v[2]);
    if (!spec) throw new Error("QR text too long");
    const [, size, totalData, blocks, dataPerBlock, ecPerBlock, align] = spec;

    // Bit buffer
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(raw.length, 8);
    for (let i = 0; i < raw.length; i++) pushBits(raw[i], 8);
    // Terminator (up to 4 zero bits)
    const maxBits = totalData * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = new Uint8Array(totalData);
    for (let i = 0; i < bits.length / 8; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
      dataBytes[i] = b;
    }
    const pad = [0xec, 0x11];
    for (let i = bits.length / 8, p = 0; i < totalData; i++, p ^= 1) dataBytes[i] = pad[p];

    // Split into blocks & compute Reed-Solomon EC
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < blocks; b++) {
      const slice = dataBytes.subarray(b * dataPerBlock, (b + 1) * dataPerBlock);
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecPerBlock));
    }

    // Interleave data codewords, then EC codewords
    const stream = [];
    for (let i = 0; i < dataPerBlock; i++) {
      for (let b = 0; b < blocks; b++) stream.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < blocks; b++) stream.push(ecBlocks[b][i]);
    }

    // Build function-pattern grid (-1 = unset, 0 = light, 1 = dark)
    const base = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setFunc = (r, c, v) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        base[r][c] = v ? 1 : 0;
        isFunc[r][c] = 1;
      }
    };

    // Finder patterns + separators
    const finder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr, c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          const dark = dist !== 2 && dist !== 4;
          setFunc(r, c, dark);
        }
      }
    };
    finder(0, 0);
    finder(0, size - 7);
    finder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    for (const r of align) {
      for (const c of align) {
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setFunc(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    // Reserve format areas + dark module
    for (let i = 0; i <= 8; i++) {
      if (!isFunc[8][i]) setFunc(8, i, 0);
      if (!isFunc[i][8]) setFunc(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, 0);
      setFunc(size - 1 - i, 8, 0);
    }
    setFunc(size - 8, 8, 1); // Fixed dark module

    // Place data bits in upward/downward 2-column zig-zag
    let bitIdx = 0;
    const totalStreamBits = stream.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5; // Skip vertical timing column
      const upward = ((size - 1 - right) >> 1) % 2 === 0;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let k = 0; k < 2; k++) {
          const c = right - k;
          if (isFunc[r][c]) continue;
          const bit = bitIdx < totalStreamBits ? (stream[bitIdx >> 3] >>> (7 - (bitIdx & 7))) & 1 : 0;
          base[r][c] = bit;
          bitIdx++;
        }
      }
    }

    function applyFormat(grid, mask) {
      const fb = formatBits(mask);
      const bit = (i) => (fb >>> i) & 1; // bit 14 is MSB, bit 0 is LSB
      const tl = [
        [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
        [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
      ];
      for (let i = 0; i < 15; i++) grid[tl[i][0]][tl[i][1]] = bit(14 - i);
      for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = bit(14 - i);
      for (let i = 0; i < 8; i++) grid[8][size - 8 + i] = bit(7 - i);
    }

    function penalty(grid) {
      let score = 0;
      // N1: 5+ consecutive same-color modules in row/col
      for (let r = 0; r < size; r++) {
        let runR = 1, runC = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === grid[r][c - 1]) runR++;
          else { if (runR >= 5) score += 3 + (runR - 5); runR = 1; }
          if (grid[c][r] === grid[c - 1][r]) runC++;
          else { if (runC >= 5) score += 3 + (runC - 5); runC = 1; }
        }
        if (runR >= 5) score += 3 + (runR - 5);
        if (runC >= 5) score += 3 + (runC - 5);
      }
      // N2: 2x2 blocks
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = grid[r][c];
          if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
        }
      }
      // N3: finder-like 1:1:3:1:1 patterns
      const match1 = (arr, i) =>
        arr[i] === 1 && arr[i + 1] === 0 && arr[i + 2] === 1 && arr[i + 3] === 1 &&
        arr[i + 4] === 1 && arr[i + 5] === 0 && arr[i + 6] === 1 &&
        ((i >= 4 && !arr[i - 1] && !arr[i - 2] && !arr[i - 3] && !arr[i - 4]) ||
         (i + 10 < size && !arr[i + 7] && !arr[i + 8] && !arr[i + 9] && !arr[i + 10]));
      const col = new Uint8Array(size);
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) col[c] = grid[c][r];
        for (let i = 0; i <= size - 7; i++) {
          if (match1(grid[r], i)) score += 40;
          if (match1(col, i)) score += 40;
        }
      }
      // N4: dark/light balance
      let dark = 0;
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) dark += grid[r][c];
      const pct = Math.abs((dark * 100) / (size * size) - 50);
      score += Math.floor(pct / 5) * 10;
      return score;
    }

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const fn = MASK_FN[m];
      const g = Array.from({ length: size }, (_, r) => {
        const row = new Uint8Array(size);
        for (let c = 0; c < size; c++) row[c] = isFunc[r][c] ? base[r][c] : base[r][c] ^ (fn(r, c) ? 1 : 0);
        return row;
      });
      applyFormat(g, m);
      const sc = penalty(g);
      if (sc < bestScore) {
        bestScore = sc;
        bestGrid = g;
      }
    }
    return { size, modules: bestGrid };
  }

  function renderQR(canvas, text, fg = "#13204d", bg = "#fbf8f0") {
    const qr = encodeBytes(text);
    const quiet = 4;
    const total = qr.size + quiet * 2;
    const scale = Math.max(4, Math.floor(240 / total));
    const px = total * scale;
    canvas.width = px;
    canvas.height = px;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = fg;
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return qr;
  }

  window.DUCKS_QR = { encode: encodeBytes, render: renderQR };
})();
