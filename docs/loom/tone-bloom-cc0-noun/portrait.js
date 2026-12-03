    // Noun 0. Original CC0 art by Nouns DAO. Full 32 × 32 official seed, including background.
    const nounZeroPortrait = (() => {
      const colors = ["#d5d7e1","#068940","#343235","#e5e5de","#ff1a0b","#fffdf4","#ffa21e","#00a556","#000000","#ffffff","#d08b11","#c16710","#ec5b43"];
      const rows = [
        "00000000000000000000000000000000",
        "00000000000000044000000000000000",
        "00000000000000044000000000000000",
        "00000000000000444400000000000000",
        "00000000000004444440000000000000",
        "00000000000004444440000000000000",
        "00000000000044444444000000000000",
        "00000000000044444444000000000000",
        "00000000000444444444400000000000",
        "00000000055555555555555000000000",
        "00000060566666666666666506000000",
        "0000006656cccccc6cccccc566000000",
        "0000006656c9988c6c9988c566000000",
        "0000006cccc9988ccc9988c566000000",
        "0000000c77c9988c7c9988c700000000",
        "0000000c77c9988c7c9988c700000000",
        "0000000077cccccc7cccccc700000000",
        "00000000777777777777777700000000",
        "00000000666898989898986600000000",
        "00000000666444444444446600000000",
        "000000000aaaaaaaabaaaaaaa0000000",
        "00000000011111111111111000000000",
        "00000000011111111111111000000000",
        "00000000011111111111111000000000",
        "00000000011111222211111000000000",
        "00000000011011223311111000000000",
        "00000000011011223311111000000000",
        "00000000011011333311111000000000",
        "00000000011011111111111000000000",
        "00000000011011111111111000000000",
        "00000000011011111111111000000000",
        "00000000011011111111111000000000"
      ];
      const tile = document.createElement('canvas');
      tile.width = tile.height = 32;
      const pixels = tile.getContext('2d');
      rows.forEach((row, y) => {
        for (let x = 0; x < 32; x++) {
          pixels.fillStyle = colors[parseInt(row[x], 16)];
          pixels.fillRect(x, y, 1, 1);
        }
      });
      return tile;
    })();

    // The desk places the frame. Paint it after grain and ripples so its CC0 pixels stay exact.
    let pendingNounZero = null;
    function placeNounZero(context, center, bottom, width) {
      pendingNounZero = { context, center, bottom, width };
    }

    function paintNounZero() {
      if (!pendingNounZero) return;
      const { context, center, bottom, width } = pendingNounZero;
      pendingNounZero = null;
      const ratio = context.getTransform().a;
      const scale = Math.max(1, Math.floor(width * ratio / 32));
      const side = 32 * scale;
      const x = Math.round(center * ratio - side / 2);
      const y = Math.round(bottom * ratio - side);
      const frame = Math.max(1, Math.round(2 * ratio));
      context.save();
      context.resetTransform();
      context.fillStyle = '#614631';
      context.fillRect(x - frame, y - frame, side + 2 * frame, side + 2 * frame);
      context.imageSmoothingEnabled = false;
      context.drawImage(nounZeroPortrait, x, y, side, side);
      context.restore();
    }
