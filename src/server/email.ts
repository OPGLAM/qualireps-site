/**
 * License-key delivery email via Resend. Plain text, factual — no HTML, no
 * tracking. Throws on a non-2xx response so the webhook can let Paddle retry.
 */
import { requireEnv } from './env';
import { SITE_ORIGIN } from '../lib/site';
import { localizePath, t, type Lang } from '../i18n';

/**
 * Subject and body of the license e-mail in a language (texts:
 * src/i18n/<lang>.ts, `email`). English unless the caller passes the
 * language of the buy page (the webhook reads it from the checkout's custom
 * data: src/server/paddle.ts `licenseLangOf`).
 */
export function licenseEmail(licenseKey: string, lang: Lang = 'en'): { subject: string; text: string } {
  const e = t(lang).email;
  const refundUrl = SITE_ORIGIN + localizePath('/refund', lang);
  const text = e.lines
    .map((line) => line.replace('{key}', licenseKey).replace('{refundUrl}', refundUrl))
    .join('\n');
  return { subject: e.subject, text };
}

export async function sendLicenseEmail(
  to: string,
  licenseKey: string,
  lang: Lang = 'en',
): Promise<void> {
  const { subject, text } = licenseEmail(licenseKey, lang);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requireEnv('RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'QualiReps <license@qualireps.app>',
      to,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend API returned ${res.status}`);
  }
}
