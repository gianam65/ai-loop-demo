/**
 * Settings use cases — the business logic layer. Validates input, coordinates
 * persistence, and exposes the badge preview. Holds no transport concerns and no
 * storage details; it depends only on the domain and the repository interface.
 */
import { validateSettings, defaultSettings, type FieldError } from '../../domain/settings';
import { decideBadge, type BadgeDecision } from '../../domain/badge';
import type { BadgeSettings } from '../../shared/types';
import type { SettingsRepository } from '../repositories/settingsRepository';

export type SaveResult =
  | { ok: true; value: BadgeSettings }
  | { ok: false; errors: FieldError[] };

export class SettingsService {
  constructor(private readonly repository: SettingsRepository) {}

  /** Current settings for a shop, falling back to safe defaults (AC5). */
  async getSettings(shop: string): Promise<BadgeSettings> {
    const stored = await this.repository.get(shop);
    return stored ?? defaultSettings();
  }

  /**
   * Validate and persist settings. Invalid input is rejected with field errors
   * and the previously stored settings are left untouched (AC6).
   */
  async saveSettings(shop: string, input: unknown): Promise<SaveResult> {
    const validation = validateSettings(input);
    if (!validation.ok) {
      return { ok: false, errors: validation.errors };
    }
    await this.repository.save(shop, validation.value);
    return { ok: true, value: validation.value };
  }

  /** Preview the badge for a given inventory using the domain decision. */
  previewBadge(settings: BadgeSettings, inventory: number): BadgeDecision {
    return decideBadge(settings, inventory);
  }
}
