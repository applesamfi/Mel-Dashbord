import { createHmac, timingSafeEqual } from 'node:crypto';

function digest(value: string) {
  return createHmac('sha256', 'mel-auth-comparison').update(value).digest();
}

export function verifyCredential(value: string, expected: string) {
  return timingSafeEqual(digest(value), digest(expected));
}

export function createSessionToken(email: string, secret: string, ttlSeconds = 60 * 60 * 8) {
  const payload = `${email.toLowerCase()}|${Date.now() + ttlSeconds * 1000}`;
  const encodedPayload = Buffer.from(payload).toString('base64url');
  const signature = createHmac('sha256', secret).update(encodedPayload).digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token: string | undefined, secret: string) {
  if (!token) return false;

  const [encodedPayload, signature, extra] = token.split('.');
  if (!encodedPayload || !signature || extra) return false;

  const expectedSignature = createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  if (signature.length !== expectedSignature.length) {
    return false;
  }

  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
    return false;
  }

  try {
    const payload = Buffer.from(encodedPayload, 'base64url').toString('utf8');
    const separatorIndex = payload.lastIndexOf('|');
    if (separatorIndex < 0) return false;

    const expiresAt = Number(payload.slice(separatorIndex + 1));
    return Number.isFinite(expiresAt) && expiresAt > Date.now();
  } catch {
    return false;
  }
}
