export function packTezosSignedMessage(message: string): string {
  const bytes = new TextEncoder().encode(message);
  const content = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  const byteLength = bytes.length.toString(16).padStart(8, '0');
  return `0501${byteLength}${content}`;
}
