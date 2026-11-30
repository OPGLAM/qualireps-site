/**
 * The purchase in the page's language (lot i18n 2, part B): the checkout's
 * locale, custom data and post-payment address, and the license e-mail's
 * language read back from the transaction's custom data (English fallback).
 * No network: fetch is replaced.
 */
import { createHmac, generateKeyPairSync } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { licenseLangOf } from './paddle';
import { CHECKOUT_LANG_KEY, PADDLE_LOCALES, checkoutCustomData, thanksPath } from '../lib/checkout';
import { LANGS } from '../i18n';
import { POST } from '../pages/api/paddle/webhook';

describe('checkout in the page language', () => {
  it('Paddle locale, custom data and /thanks address of each language', () => {
    expect(PADDLE_LOCALES).toEqual({ en: 'en', fr: 'fr', de: 'de', es: 'es' });
    expect(checkoutCustomData('de')).toEqual({ lang: 'de' });
    expect(CHECKOUT_LANG_KEY).toBe('lang');
    expect(LANGS.map(thanksPath)).toEqual(['/thanks', '/fr/thanks', '/de/thanks', '/es/thanks']);
  });

  it('every page with a price passes its language to the Paddle bootstrap; the buy page opens the checkout with it', async () => {
    const { readFileSync } = await import('node:fs');
    const path = await import('node:path');
    const root = path.resolve(__dirname, '..', '..');
    const read = (p: string) => readFileSync(path.join(root, p), 'utf8');
    for (const view of ['HomePage', 'PricingPage', 'FormGuidePage', 'BuyPage']) {
      expect(read(`src/views/${view}.astro`), view).toContain('<PaddlePrice lang={lang} />');
    }
    const buy = read('src/views/BuyPage.astro');
    expect(buy).toContain('checkoutLocale: PADDLE_LOCALES[lang], customData: checkoutCustomData(lang)');
    expect(buy).toMatch(/customData: customData,/);
    expect(buy).toMatch(/locale: checkoutLocale,/);
    const price = read('src/components/PaddlePrice.astro');
    expect(price).toContain('const thanksUrlPath = thanksPath(lang);');
    expect(price).not.toContain("'/thanks?txn='");
  });
});

describe('license e-mail language', () => {
  it('the language the checkout carried', () => {
    expect(licenseLangOf({ custom_data: { lang: 'fr' } })).toBe('fr');
    expect(licenseLangOf({ custom_data: { lang: 'de', other: 1 } })).toBe('de');
    expect(licenseLangOf({ custom_data: { lang: 'es' } })).toBe('es');
    expect(licenseLangOf({ custom_data: { lang: 'en' } })).toBe('en');
  });

  it('English when the custom data is missing, malformed or names an unknown language', () => {
    expect(licenseLangOf({})).toBe('en');
    expect(licenseLangOf({ custom_data: null })).toBe('en');
    expect(licenseLangOf({ custom_data: 'fr' })).toBe('en');
    expect(licenseLangOf({ custom_data: ['fr'] })).toBe('en');
    expect(licenseLangOf({ custom_data: {} })).toBe('en');
    expect(licenseLangOf({ custom_data: { lang: 'it' } })).toBe('en');
    expect(licenseLangOf({ custom_data: { lang: 'FR' } })).toBe('en');
    expect(licenseLangOf({ custom_data: { lang: 7 } })).toBe('en');
  });
});

describe('webhook: the e-mail goes out in the checkout language', () => {
  const SECRET = 'whsec_test';
  const env = { ...process.env };

  afterEach(() => {
    process.env = { ...env };
    vi.unstubAllGlobals();
  });

  async function deliver(customData: unknown): Promise<{ status: number; email?: { subject: string; text: string } }> {
    const { privateKey } = generateKeyPairSync('ed25519');
    process.env.PADDLE_WEBHOOK_SECRET = SECRET;
    process.env.PADDLE_API_KEY = 'pdl_test';
    process.env.RESEND_API_KEY = 're_test';
    process.env.LICENSE_SIGNING_KEY = privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64');
    let sent: { subject: string; text: string } | undefined;
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init?: { body?: string }) => {
        if (url.includes('/customers/')) {
          return new Response(JSON.stringify({ data: { email: 'buyer@example.com' } }), { status: 200 });
        }
        if (url === 'https://api.resend.com/emails') {
          sent = JSON.parse(init?.body ?? '{}');
          return new Response('{}', { status: 200 });
        }
        return new Response('not found', { status: 404 });
      }),
    );
    const raw = JSON.stringify({
      event_type: 'transaction.completed',
      data: {
        id: 'txn_01',
        customer_id: 'ctm_01',
        billed_at: '2026-12-01T10:00:00Z',
        created_at: '2026-12-01T09:59:00Z',
        ...(customData === undefined ? {} : { custom_data: customData }),
      },
    });
    const ts = '1764583200';
    const h1 = createHmac('sha256', SECRET).update(`${ts}:${raw}`, 'utf8').digest('hex');
    const request = new Request('https://qualireps.app/api/paddle/webhook', {
      method: 'POST',
      headers: { 'paddle-signature': `ts=${ts};h1=${h1}` },
      body: raw,
    });
    // The handler only reads `request` from its context.
    const res = await POST({ request } as unknown as Parameters<typeof POST>[0]);
    return { status: res.status, email: sent };
  }

  it('French checkout → French e-mail (its refund page under /fr)', async () => {
    const { status, email } = await deliver({ lang: 'fr' });
    expect(status).toBe(200);
    expect(email?.text).toContain('https://qualireps.app/fr/refund');
  });

  it('no custom data, or an unknown language → English e-mail', async () => {
    for (const customData of [undefined, null, { lang: 'pt' }]) {
      const { status, email } = await deliver(customData);
      expect(status).toBe(200);
      expect(email?.subject).toBe('Your QualiReps license key');
      expect(email?.text).toContain('Refund policy: https://qualireps.app/refund');
    }
  });
});
