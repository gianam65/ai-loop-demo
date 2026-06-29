/**
 * Settings controller — the transport boundary. It parses/guards the request,
 * delegates to the {@link SettingsService}, and maps the result to an HTTP-style
 * status + body. It contains NO business logic (see backend standards).
 *
 * Status mapping:
 *   200 — success (settings returned)
 *   400 — malformed request (missing shop / non-object body)
 *   422 — well-formed but invalid settings (field errors)
 */
import type { BadgeSettings } from '../../shared/types';
import type { FieldError } from '../../domain/settings';
import type { SettingsService } from '../services/settingsService';

export type ControllerResult =
  | { status: 200; body: BadgeSettings }
  | { status: 400; body: { error: string } }
  | { status: 422; body: { errors: FieldError[] } };

export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  async handleGet(shop: string): Promise<ControllerResult> {
    if (!shop) {
      return { status: 400, body: { error: 'Missing shop.' } };
    }
    const settings = await this.service.getSettings(shop);
    return { status: 200, body: settings };
  }

  async handleSave(shop: string, body: unknown): Promise<ControllerResult> {
    if (!shop) {
      return { status: 400, body: { error: 'Missing shop.' } };
    }
    if (typeof body !== 'object' || body === null) {
      return { status: 400, body: { error: 'Request body must be a settings object.' } };
    }

    const result = await this.service.saveSettings(shop, body);
    if (!result.ok) {
      return { status: 422, body: { errors: result.errors } };
    }
    return { status: 200, body: result.value };
  }
}
