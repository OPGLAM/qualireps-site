/** The license e-mail's texts (dictionaries, `email`): the English one unchanged by lot i18n 2. */
import { describe, expect, it } from 'vitest';
import { licenseEmail } from './email';

describe('license e-mail', () => {
  it('English: the same subject and body as before the dictionaries', () => {
    const { subject, text } = licenseEmail('QR1.abc');
    expect(subject).toBe('Your QualiReps license key');
    expect(text).toBe(
      [
        'Thank you for purchasing QualiReps.',
        '',
        'Your license key:',
        '',
        'QR1.abc',
        '',
        'Enter it in the app: Settings → License.',
        '',
        'One license covers every platform — Android, iOS, and desktop. Keep this',
        'email; re-enter the key if you reinstall.',
        '',
        'Refund policy: https://qualireps.app/refund',
      ].join('\n'),
    );
  });

  it('another language links its own refund page', () => {
    expect(licenseEmail('QR1.abc', 'fr').text).toContain('https://qualireps.app/fr/refund');
    expect(licenseEmail('QR1.abc', 'de').text).toContain('QR1.abc');
  });
});
