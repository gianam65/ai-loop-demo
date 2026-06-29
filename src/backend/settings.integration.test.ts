/**
 * Integration test: exercises the full backend stack
 * controller → service → repository → domain, with no mocks.
 */
import { describe, it, expect } from 'vitest';
import { SettingsController } from './controllers/settingsController';
import { SettingsService } from './services/settingsService';
import { InMemorySettingsRepository } from './repositories/inMemorySettingsRepository';
import type { BadgeSettings } from '../shared/types';

const SHOP = 'integration.myshopify.com';

function buildStack(): SettingsController {
  return new SettingsController(new SettingsService(new InMemorySettingsRepository()));
}

const settings: BadgeSettings = {
  enabled: true,
  text: 'Only {inventory} left',
  color: '#d72c0d',
  icon: 'fire',
  threshold: 5,
};

describe('backend integration', () => {
  it('save → get round-trips through every layer (AC1–AC7)', async () => {
    const controller = buildStack();

    const saved = await controller.handleSave(SHOP, settings);
    expect(saved.status).toBe(200);

    const fetched = await controller.handleGet(SHOP);
    expect(fetched.status).toBe(200);
    expect(fetched.body).toEqual(settings);
  });

  it('preview reflects the saved threshold across the full stack (AC1–AC3)', async () => {
    const repo = new InMemorySettingsRepository();
    const service = new SettingsService(repo);
    const controller = new SettingsController(service);

    await controller.handleSave(SHOP, settings);
    const current = await service.getSettings(SHOP);

    expect(service.previewBadge(current, 5).visible).toBe(true); // equal → shows
    expect(service.previewBadge(current, 6).visible).toBe(false); // above → hidden
    const below = service.previewBadge(current, 2);
    expect(below.visible).toBe(true);
    if (below.visible) expect(below.text).toBe('Only 2 left');
  });

  it('rejecting an invalid save leaves prior good settings intact (AC6)', async () => {
    const controller = buildStack();
    await controller.handleSave(SHOP, settings);

    const rejected = await controller.handleSave(SHOP, { ...settings, threshold: -9 });
    expect(rejected.status).toBe(422);

    const fetched = await controller.handleGet(SHOP);
    expect(fetched.body).toEqual(settings);
  });
});
