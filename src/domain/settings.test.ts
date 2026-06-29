import { describe, it, expect } from 'vitest';
import { validateSettings, defaultSettings } from './settings';
import type { BadgeSettings } from '../shared/types';

const valid: BadgeSettings = {
  enabled: true,
  text: 'Only {inventory} left',
  color: '#d72c0d',
  icon: 'fire',
  threshold: 5,
};

function errorFields(input: unknown): string[] {
  const result = validateSettings(input);
  return result.ok ? [] : result.errors.map((e) => e.field);
}

describe('validateSettings', () => {
  it('accepts a fully valid payload (AC6 positive)', () => {
    const result = validateSettings(valid);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toEqual(valid);
  });

  it('accepts short-form #RGB colors', () => {
    expect(validateSettings({ ...valid, color: '#0a0' }).ok).toBe(true);
  });

  it('rejects a negative threshold (AC6)', () => {
    expect(errorFields({ ...valid, threshold: -1 })).toContain('threshold');
  });

  it('rejects a non-integer threshold (AC6)', () => {
    expect(errorFields({ ...valid, threshold: 2.5 })).toContain('threshold');
  });

  it('rejects empty text (AC6)', () => {
    expect(errorFields({ ...valid, text: '' })).toContain('text');
  });

  it('rejects whitespace-only text (AC6)', () => {
    expect(errorFields({ ...valid, text: '   ' })).toContain('text');
  });

  it('rejects a malformed color (AC6)', () => {
    expect(errorFields({ ...valid, color: 'red' })).toContain('color');
  });

  it('rejects an unknown icon (AC6)', () => {
    expect(errorFields({ ...valid, icon: 'wat' })).toContain('icon');
  });

  it('rejects a non-boolean enabled (AC6)', () => {
    expect(errorFields({ ...valid, enabled: 'yes' })).toContain('enabled');
  });

  it('rejects a non-object payload (AC6)', () => {
    expect(validateSettings(null).ok).toBe(false);
    expect(validateSettings('nope').ok).toBe(false);
  });

  it('returns ALL field errors at once, not just the first (AC6 quality)', () => {
    const fields = errorFields({ enabled: 'x', text: '', color: 'no', icon: 'no', threshold: -3 });
    expect(fields).toEqual(
      expect.arrayContaining(['enabled', 'text', 'color', 'icon', 'threshold']),
    );
  });

  it('trims surrounding whitespace from text on accept', () => {
    const result = validateSettings({ ...valid, text: '  In Stock  ' });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.text).toBe('In Stock');
  });
});

describe('defaultSettings', () => {
  it('is itself valid (AC5)', () => {
    expect(validateSettings(defaultSettings()).ok).toBe(true);
  });

  it('is disabled by default so nothing renders until the merchant opts in (AC5)', () => {
    expect(defaultSettings().enabled).toBe(false);
  });
});
