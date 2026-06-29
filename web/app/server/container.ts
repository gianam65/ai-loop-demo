/**
 * Composition root for the backend. Wires the layers together once and hands out
 * a ready {@link SettingsController}. This is the only place concrete
 * implementations are chosen, so swapping the in-memory repository for a durable
 * one (ADR-0003) is a one-line change here.
 *
 * This module is framework-agnostic (no Remix/Shopify imports) so it is part of
 * the typechecked, gated surface.
 */
import { SettingsController } from '../../../src/backend/controllers/settingsController';
import { SettingsService } from '../../../src/backend/services/settingsService';
import { InMemorySettingsRepository } from '../../../src/backend/repositories/inMemorySettingsRepository';

// One process-wide repository instance for the MVP. Replace with a persistent
// SettingsRepository implementation for production.
const repository = new InMemorySettingsRepository();
const service = new SettingsService(repository);
const controller = new SettingsController(service);

export function getSettingsController(): SettingsController {
  return controller;
}
