function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function fnv1a(bytes: Uint8Array): string {
  let hash = 0x811c9dc5;
  for (const byte of bytes) {
    hash ^= byte;
    hash = (hash * 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

export async function computeStrongEtag(body: string): Promise<string> {
  const bytes = new TextEncoder().encode(body);
  const crypto = globalThis.crypto;

  if (crypto?.subtle?.digest) {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return `"pc-sha256-${toHex(digest)}"`;
  }

  return `"pc-fnv1a-${fnv1a(bytes)}"`;
}
