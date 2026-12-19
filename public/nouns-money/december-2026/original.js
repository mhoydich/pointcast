// Keep the original, print-resolution book intact while serving assets under the Pages size limit.
(() => {
  const prepare = document.querySelector('#prepare');
  const save = document.querySelector('#original');
  const progress = document.querySelector('#progress');
  const digest = '5ea728e2b4ab01f995374484df1b74699bf1de2fe396cba7ca27887161885d6b';
  if (!globalThis.crypto?.subtle || !globalThis.URL?.createObjectURL) return;
  prepare.hidden = false;
  prepare.addEventListener('click', async () => {
    if (prepare.disabled) return;
    prepare.disabled = true;
    try {
      const parts = [];
      for (let i = 0; i < 4; i++) {
        progress.textContent = 'Loading part ' + (i + 1) + ' of 4…';
        const response = await fetch('original/book-' + i + '.bin', { credentials: 'omit' });
        if (!response.ok) throw Error('Unavailable');
        const part = await response.arrayBuffer();
        if (part.byteLength !== (i === 3 ? 9230535 : 9230537)) throw Error('Incomplete');
        parts.push(part);
      }
      progress.textContent = 'Checking the original…';
      const book = new Blob(parts, { type: 'application/pdf' });
      parts.length = 0;
      const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', await book.arrayBuffer()));
      if (Array.from(sum, n => n.toString(16).padStart(2, '0')).join('') !== digest) throw Error('Checksum');
      save.href = URL.createObjectURL(book);
      save.hidden = false;
      prepare.hidden = true;
      progress.textContent = 'Verified against the original. Your PDF is ready to save.';
      save.focus({preventScroll:true});
    } catch {
      prepare.disabled = false;
      progress.textContent = 'The original could not be verified. Try again or open the smaller PDF above.';
    }
  });
})();
