import { describe, it, expect } from 'vitest';
import { InMemorySettingsRepository } from './inMemorySettingsRepository';
import type { BadgeSettings } from '../../shared/types';

const settings: BadgeSettings = {
  enabled: true,
  text: 'Only {inventory} left',
  color: '#d72c0d',
  icon: 'fire',
  threshold: 5,
};

describe('InMemorySettingsRepository', () => {
  it('returns null for an unknown shop (AC5)', async () => {
    const repo = new InMemorySettingsRepository();
    expect(await repo.get('unknown.myshopify.com')).toBeNull();
  });

  it('round-trips saved settings exactly (AC7)', async () => {
    const repo = new InMemorySettingsRepository();
    await repo.save('shop-a.myshopify.com', settings);
    expect(await repo.get('shop-a.myshopify.com')).toEqual(settings);
  });

  it('isolates settings per shop (AC7)', async () => {
    const repo = new InMemorySettingsRepository();
    await repo.save('shop-a.myshopify.com', settings);
    await repo.save('shop-b.myshopify.com', { ...settings, threshold: 99 });
    expect((await repo.get('shop-a.myshopify.com'))?.threshold).toBe(5);
    expect((await repo.get('shop-b.myshopify.com'))?.threshold).toBe(99);
  });

  it('stores a copy so later caller mutation does not leak in', async () => {
    const repo = new InMemorySettingsRepository();
    const mutable = { ...settings };
    await repo.save('shop-a.myshopify.com', mutable);
    mutable.threshold = 0;
    expect((await repo.get('shop-a.myshopify.com'))?.threshold).toBe(5);
  });

  it('returns a copy so mutating the result does not corrupt the store', async () => {
    const repo = new InMemorySettingsRepository();
    await repo.save('shop-a.myshopify.com', settings);
    const first = await repo.get('shop-a.myshopify.com');
    if (first) first.threshold = 0;
    expect((await repo.get('shop-a.myshopify.com'))?.threshold).toBe(5);
  });
});
