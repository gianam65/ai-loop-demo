/**
 * Thin HTTP client for the settings endpoints. Injected into the page component
 * so the UI can be tested against a fake without a network or Shopify session.
 */
import type { BadgeSettings } from '../../src/shared/types';
import type { FieldError } from '../../src/domain/settings';

export type SaveOutcome =
  | { ok: true; value: BadgeSettings }
  | { ok: false; errors: FieldError[] };

export interface SettingsApi {
  load(): Promise<BadgeSettings>;
  save(settings: BadgeSettings): Promise<SaveOutcome>;
}

/** Default implementation backed by the embedded app's `/api/settings` route. */
export function createHttpSettingsApi(baseUrl = '/api/settings'): SettingsApi {
  return {
    async load() {
      const response = await fetch(baseUrl, { headers: { Accept: 'application/json' } });
      if (!response.ok) {
        throw new Error(`Failed to load settings (${response.status})`);
      }
      return (await response.json()) as BadgeSettings;
    },

    async save(settings) {
      const response = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (response.status === 422) {
        const body = (await response.json()) as { errors: FieldError[] };
        return { ok: false, errors: body.errors };
      }
      if (!response.ok) {
        throw new Error(`Failed to save settings (${response.status})`);
      }
      return { ok: true, value: (await response.json()) as BadgeSettings };
    },
  };
}
