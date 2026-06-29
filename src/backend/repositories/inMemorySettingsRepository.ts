/**
 * In-memory {@link SettingsRepository}. Used for the MVP and tests. Settings are
 * not durable across process restarts — recorded as tech debt (see ADR-0003).
 *
 * Stores and returns copies so callers cannot mutate the backing store by
 * reference.
 */
import type { BadgeSettings } from '../../shared/types';
import type { SettingsRepository } from './settingsRepository';

export class InMemorySettingsRepository implements SettingsRepository {
  private readonly store = new Map<string, BadgeSettings>();

  async get(shop: string): Promise<BadgeSettings | null> {
    const stored = this.store.get(shop);
    return stored ? { ...stored } : null;
  }

  async save(shop: string, settings: BadgeSettings): Promise<void> {
    this.store.set(shop, { ...settings });
  }
}
