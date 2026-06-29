import { describe, it, expect, beforeEach } from 'vitest';
import { SettingsController } from './settingsController';
import { SettingsService } from '../services/settingsService';
import { InMemorySettingsRepository } from '../repositories/inMemorySettingsRepository';
import type { BadgeSettings } from '../../shared/types';

const valid: BadgeSettings = {
  enabled: true,
  text: 'In stock',
  color: '#008060',
  icon: 'check',
  threshold: 3,
};

const SHOP = 'shop.myshopify.com';

describe('SettingsController', () => {
  let controller: SettingsController;

  beforeEach(() => {
    controller = new SettingsController(new SettingsService(new InMemorySettingsRepository()));
  });

  it('handleGet returns 200 with settings (AC7)', async () => {
    const res = await controller.handleGet(SHOP);
    expect(res.status).toBe(200);
  });

  it('handleSave with a valid body returns 200 with the saved settings (AC7)', async () => {
    const res = await controller.handleSave(SHOP, valid);
    expect(res.status).toBe(200);
    if (res.status === 200) expect(res.body).toEqual(valid);
  });

  it('handleSave persists so a subsequent handleGet returns the saved settings (AC7)', async () => {
    await controller.handleSave(SHOP, valid);
    const res = await controller.handleGet(SHOP);
    expect(res.body).toEqual(valid);
  });

  it('handleSave with invalid fields returns 422 with field errors (AC6)', async () => {
    const res = await controller.handleSave(SHOP, { ...valid, threshold: -2 });
    expect(res.status).toBe(422);
    if (res.status === 422) expect(res.body.errors.map((e) => e.field)).toContain('threshold');
  });

  it('handleSave with a non-object body returns 400 (AC6)', async () => {
    const res = await controller.handleSave(SHOP, 'garbage');
    expect(res.status).toBe(400);
  });

  it('handleSave with a blank shop returns 400', async () => {
    const res = await controller.handleSave('', valid);
    expect(res.status).toBe(400);
  });
});
