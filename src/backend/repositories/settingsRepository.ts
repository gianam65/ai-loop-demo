/**
 * Persistence boundary for badge settings. The service depends on this
 * interface, never a concrete store (dependency inversion). See ADR-0003.
 */
import type { BadgeSettings } from '../../shared/types';

export interface SettingsRepository {
  /** Return the stored settings for a shop, or `null` if none exist. */
  get(shop: string): Promise<BadgeSettings | null>;

  /** Persist the settings for a shop, replacing any existing record. */
  save(shop: string, settings: BadgeSettings): Promise<void>;
}
