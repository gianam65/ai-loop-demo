/**
 * Badge decision — the single source of truth for whether a badge shows and
 * with what content. Pure: no I/O, no framework. See ADR-0004.
 */
import { ICONS } from '../shared/types';
import type { BadgeSettings, Icon } from '../shared/types';

/** No badge should be rendered. */
export interface HiddenBadge {
  visible: false;
}

/** A badge should be rendered with these resolved values. */
export interface VisibleBadge {
  visible: true;
  text: string;
  color: string;
  icon: Icon;
}

export type BadgeDecision = HiddenBadge | VisibleBadge;

const HIDDEN: HiddenBadge = { visible: false };
const INVENTORY_PLACEHOLDER = '{inventory}';

/** Clamp inventory to a sane non-negative integer; bad data never throws. */
function normalizeInventory(inventory: number): number {
  if (!Number.isFinite(inventory) || inventory < 0) return 0;
  return Math.floor(inventory);
}

/** Coerce an unknown/stored icon value to a valid {@link Icon}. */
function normalizeIcon(icon: string): Icon {
  return (ICONS as readonly string[]).includes(icon) ? (icon as Icon) : 'none';
}

/** Replace every `{inventory}` placeholder with the (normalized) count. */
export function renderText(template: string, inventory: number): string {
  return template.split(INVENTORY_PLACEHOLDER).join(String(normalizeInventory(inventory)));
}

/**
 * Decide whether the badge shows for a given inventory level.
 *
 * The badge is visible when it is enabled and `inventory <= threshold`
 * (inclusive). Inventory and icon are normalized defensively so malformed data
 * degrades gracefully instead of throwing.
 */
export function decideBadge(settings: BadgeSettings, inventory: number): BadgeDecision {
  if (!settings.enabled) return HIDDEN;

  const normalized = normalizeInventory(inventory);
  if (normalized > settings.threshold) return HIDDEN;

  return {
    visible: true,
    text: renderText(settings.text, normalized),
    color: settings.color,
    icon: normalizeIcon(settings.icon),
  };
}
