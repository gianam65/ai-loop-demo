import { describe, it, expect, beforeEach } from 'vitest';
import { SettingsService } from './settingsService';
import { InMemorySettingsRepository } from '../repositories/inMemorySettingsRepository';
import { defaultSettings } from '../../domain/settings';
import type { BadgeSettings } from '../../shared/types';

const valid: BadgeSettings = {
  enabled: true,
  text: 'Only {inventory} left',
  color: '#008060',
  icon: 'check',
  threshold: 4,
};

describe('SettingsService', () => {
  let repo: InMemorySettingsRepository;
  let service: SettingsService;

  beforeEach(() => {
    repo = new InMemorySettingsRepository();
    service = new SettingsService(repo);
  });

  it('returns defaults when nothing is stored (AC5)', async () => {
    expect(await service.getSettings('shop.myshopify.com')).toEqual(defaultSettings());
  });

  it('returns stored settings when present (AC7)', async () => {
    await service.saveSettings('shop.myshopify.com', valid);
    expect(await service.getSettings('shop.myshopify.com')).toEqual(valid);
  });

  it('persists valid settings and echoes the normalized value (AC7)', async () => {
    const result = await service.saveSettings('shop.myshopify.com', { ...valid, text: '  Hi {inventory}  ' });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.text).toBe('Hi {inventory}');
  });

  it('rejects invalid settings with field errors (AC6)', async () => {
    const result = await service.saveSettings('shop.myshopify.com', { ...valid, threshold: -1 });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.map((e) => e.field)).toContain('threshold');
  });

  it('does NOT overwrite stored settings when validation fails (AC6)', async () => {
    await service.saveSettings('shop.myshopify.com', valid);
    await service.saveSettings('shop.myshopify.com', { ...valid, color: 'not-a-color' });
    expect(await service.getSettings('shop.myshopify.com')).toEqual(valid);
  });

  it('previewBadge delegates to the domain decision (AC1–AC4)', async () => {
    expect(service.previewBadge(valid, 2).visible).toBe(true);
    expect(service.previewBadge(valid, 99).visible).toBe(false);
    expect(service.previewBadge({ ...valid, enabled: false }, 0).visible).toBe(false);
  });
});
