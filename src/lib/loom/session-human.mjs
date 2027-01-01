/**
 * Derive a verified Loom human identity from an authenticated PointCast session user.
 * Only called server-side after readSessionFromRequest() verifies the HttpOnly session cookie.
 */

const HANDLE_RE = /^[a-z0-9][a-z0-9_.-]{0,31}$/;
const PROVIDER_PRIORITY = ['x', 'github', 'google', 'apple', 'email', 'passkey'];

function cleanHandle(raw) {
  const s = String(raw ?? '')
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/[^a-z0-9_.-]+/g, '-')
    .replace(/^[^a-z0-9]+/, '')
    .replace(/[-._]+$/, '')
    .slice(0, 32);
  return HANDLE_RE.test(s) && s !== 'collator' ? s : null;
}

export function sessionHumanFromUser(user) {
  if (!user || typeof user !== 'object' || typeof user.userId !== 'string' || !user.userId.trim()) {
    return null;
  }
  const identities = Array.isArray(user.identities) ? user.identities : [];
  let handle = null;
  for (const provider of PROVIDER_PRIORITY) {
    const match = identities.find((id) => id?.provider === provider && id?.username);
    if (match) {
      handle = cleanHandle(match.username);
      if (handle) break;
    }
  }
  if (!handle) {
    for (const id of identities) {
      if (id?.username) {
        handle = cleanHandle(id.username);
        if (handle) break;
      }
    }
  }
  if (!handle && user.preferredName) {
    handle = cleanHandle(user.preferredName);
  }
  if (!handle) {
    handle = cleanHandle(user.userId);
  }
  if (!handle) return null;

  const name = String(user.preferredName ?? '').trim().slice(0, 40) || handle;
  return {
    userId: user.userId,
    handle,
    address: `@${handle}`,
    name: /^collator$/i.test(name) ? handle : name,
  };
}
