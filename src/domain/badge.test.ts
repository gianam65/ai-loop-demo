import { describe, it, expect } from 'vitest';
import { decideBadge, renderText } from './badge';
import type { BadgeSettings } from '../shared/types';

const base: BadgeSettings = {
  enabled: true,
  text: 'Only {inventory} left',
  color: '#d72c0d',
  icon: 'fire',
  threshold: 5,
};

describe('decideBadge', () => {
  it('renders when inventory is below the threshold (AC1, AC8)', () => {
    const result = decideBadge(base, 3);
    expect(result).toEqual({
      visible: true,
      text: 'Only 3 left',
      color: '#d72c0d',
      icon: 'fire',
    });
  });

  it('renders when inventory equals the threshold — inclusive (AC2)', () => {
    const result = decideBadge(base, 5);
    expect(result.visible).toBe(true);
    if (result.visible) expect(result.text).toBe('Only 5 left');
  });

  it('hides when inventory is above the threshold (AC3)', () => {
    expect(decideBadge(base, 6)).toEqual({ visible: false });
  });

  it('hides when disabled, regardless of inventory (AC4)', () => {
    expect(decideBadge({ ...base, enabled: false }, 0)).toEqual({ visible: false });
  });

  it('renders at inventory 0 when threshold >= 0 (edge: sold-out)', () => {
    const result = decideBadge(base, 0);
    expect(result.visible).toBe(true);
    if (result.visible) expect(result.text).toBe('Only 0 left');
  });

  it('with threshold 0 renders only at inventory 0 (edge: zero threshold)', () => {
    const settings = { ...base, threshold: 0 };
    expect(decideBadge(settings, 0).visible).toBe(true);
    expect(decideBadge(settings, 1).visible).toBe(false);
  });

  it('normalizes negative inventory to 0 and never throws (edge: bad data)', () => {
    const result = decideBadge(base, -4);
    expect(result.visible).toBe(true);
    if (result.visible) expect(result.text).toBe('Only 0 left');
  });

  it('normalizes an unknown stored icon to "none" and never throws (edge: bad data)', () => {
    const result = decideBadge({ ...base, icon: 'wat' as BadgeSettings['icon'] }, 3);
    expect(result.visible).toBe(true);
    if (result.visible) expect(result.icon).toBe('none');
  });

  it('renders text without the placeholder verbatim (AC8)', () => {
    const result = decideBadge({ ...base, text: 'Sold Out' }, 0);
    if (result.visible) expect(result.text).toBe('Sold Out');
  });

  it('passes the configured color through (AC1)', () => {
    const result = decideBadge({ ...base, color: '#008060' }, 1);
    if (result.visible) expect(result.color).toBe('#008060');
  });
});

describe('renderText', () => {
  it('substitutes every {inventory} occurrence', () => {
    expect(renderText('{inventory} left of {inventory}', 7)).toBe('7 left of 7');
  });

  it('normalizes negative inventory to 0', () => {
    expect(renderText('Only {inventory} left', -2)).toBe('Only 0 left');
  });
});
