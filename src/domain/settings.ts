/**
 * Settings validation — the boundary that protects persistence from malformed
 * input. Pure and framework-agnostic; reused by the service and controller.
 */
import { ICONS } from '../shared/types';
import type { BadgeSettings, Icon } from '../shared/types';

export interface FieldError {
  field: keyof BadgeSettings;
  message: string;
}

export type ValidationResult =
  | { ok: true; value: BadgeSettings }
  | { ok: false; errors: FieldError[] };

const COLOR_PATTERN = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

/** Sensible, valid, and disabled defaults — nothing renders until opted in. */
export function defaultSettings(): BadgeSettings {
  return {
    enabled: false,
    text: 'Only {inventory} left',
    color: '#d72c0d',
    icon: 'fire',
    threshold: 5,
  };
}

function isIcon(value: unknown): value is Icon {
  return typeof value === 'string' && (ICONS as readonly string[]).includes(value);
}

/**
 * Validate an untrusted payload into {@link BadgeSettings}. Collects *all* field
 * errors (not just the first) so the UI can show them together. On success, the
 * returned value is normalized (text trimmed).
 */
export function validateSettings(input: unknown): ValidationResult {
  if (typeof input !== 'object' || input === null) {
    return { ok: false, errors: [{ field: 'enabled', message: 'Settings payload must be an object.' }] };
  }

  const raw = input as Record<string, unknown>;
  const errors: FieldError[] = [];

  if (typeof raw.enabled !== 'boolean') {
    errors.push({ field: 'enabled', message: 'Enabled must be true or false.' });
  }

  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  if (typeof raw.text !== 'string' || text.length === 0) {
    errors.push({ field: 'text', message: 'Badge text is required.' });
  }

  if (typeof raw.color !== 'string' || !COLOR_PATTERN.test(raw.color)) {
    errors.push({ field: 'color', message: 'Color must be a hex value like #d72c0d.' });
  }

  if (!isIcon(raw.icon)) {
    errors.push({ field: 'icon', message: `Icon must be one of: ${ICONS.join(', ')}.` });
  }

  if (
    typeof raw.threshold !== 'number' ||
    !Number.isInteger(raw.threshold) ||
    raw.threshold < 0
  ) {
    errors.push({ field: 'threshold', message: 'Threshold must be a whole number of 0 or more.' });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      enabled: raw.enabled as boolean,
      text,
      color: raw.color as string,
      icon: raw.icon as Icon,
      threshold: raw.threshold as number,
    },
  };
}
