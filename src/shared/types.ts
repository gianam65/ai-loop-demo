/**
 * Shared data contracts for Inventory Badge.
 *
 * These types are framework-agnostic and used by every layer (domain, backend,
 * frontend). They contain no behavior.
 */

/** The fixed allow-list of badge icons. Anything else is invalid input. */
export const ICONS = ['none', 'fire', 'check', 'cross', 'sparkle'] as const;

export type Icon = (typeof ICONS)[number];

/**
 * A merchant's badge configuration for one shop.
 *
 * @property enabled    Whether the badge is active at all.
 * @property text       Text template; the literal `{inventory}` is replaced with
 *                      the current inventory count at render time.
 * @property color      CSS color in `#RGB` or `#RRGGBB` form.
 * @property icon       One of {@link ICONS}.
 * @property threshold  Non-negative integer; the badge shows when
 *                      `inventory <= threshold`.
 */
export interface BadgeSettings {
  enabled: boolean;
  text: string;
  color: string;
  icon: Icon;
  threshold: number;
}
