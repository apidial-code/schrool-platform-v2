import { describe, it, expect } from 'vitest';
import { ENV } from './_core/env';

describe('Brevo Email Service Configuration', () => {
  it('should have all required Brevo environment variables', () => {
    expect(ENV.brevoApiKey).toBeDefined();
    expect(ENV.brevoApiKey).toContain('xkeysib-');
    expect(ENV.brevoFromEmail).toBeDefined();
    expect(ENV.brevoFromEmail).toContain('@');
    expect(ENV.brevoFromName).toBeDefined();
    expect(ENV.brevoFromName.length).toBeGreaterThan(0);
  });

  it('should have valid email format for sender', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test(ENV.brevoFromEmail)).toBe(true);
  });

  it('should have correct Brevo API key format', () => {
    // Brevo API keys start with "xkeysib-" followed by hex characters
    expect(ENV.brevoApiKey).toMatch(/^xkeysib-[a-f0-9]+$/);
    expect(ENV.brevoApiKey.length).toBeGreaterThan(40);
  });
});
