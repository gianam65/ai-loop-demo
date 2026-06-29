import { describe, it, expect } from 'vitest';
import { initialFormState, settingsFormReducer } from './settingsForm';
import { defaultSettings } from '../../src/domain/settings';
import type { BadgeSettings } from '../../src/shared/types';

const loaded: BadgeSettings = {
  enabled: true,
  text: 'Only {inventory} left',
  color: '#d72c0d',
  icon: 'fire',
  threshold: 5,
};

describe('settingsFormReducer', () => {
  it('starts in the loading state (AC9)', () => {
    expect(initialFormState().status).toBe('loading');
  });

  it('"loaded" moves to idle with the fetched values (AC9)', () => {
    const state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    expect(state.status).toBe('idle');
    expect(state.values).toEqual(loaded);
  });

  it('"loadFailed" moves to a retryable error state (AC9)', () => {
    const state = settingsFormReducer(initialFormState(), { type: 'loadFailed', message: 'Network down' });
    expect(state.status).toBe('error');
    expect(state.operationError).toBe('Network down');
  });

  it('editing a field updates its value and clears its prior error (AC9)', () => {
    let state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    state = settingsFormReducer(state, { type: 'submit' }); // valid → no errors anyway
    state = { ...state, fieldErrors: { text: 'Badge text is required.' }, status: 'idle' };
    state = settingsFormReducer(state, { type: 'editField', patch: { text: 'In stock' } });
    expect(state.values.text).toBe('In stock');
    expect(state.fieldErrors.text).toBeUndefined();
  });

  it('recomputes the live preview when a field changes (AC9)', () => {
    let state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    state = settingsFormReducer(state, { type: 'setPreviewInventory', inventory: 2 });
    expect(state.preview.visible).toBe(true);
    if (state.preview.visible) expect(state.preview.text).toBe('Only 2 left');
  });

  it('submitting invalid values populates field errors and does NOT enter saving (AC6, AC9)', () => {
    let state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    state = settingsFormReducer(state, { type: 'editField', patch: { threshold: -1 } });
    state = settingsFormReducer(state, { type: 'submit' });
    expect(state.status).not.toBe('saving');
    expect(state.fieldErrors.threshold).toBeDefined();
  });

  it('submitting valid values enters the saving state (AC9)', () => {
    let state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    state = settingsFormReducer(state, { type: 'submit' });
    expect(state.status).toBe('saving');
    expect(state.fieldErrors).toEqual({});
  });

  it('"saveSucceeded" moves to the saved (success) state (AC9)', () => {
    let state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    state = settingsFormReducer(state, { type: 'submit' });
    state = settingsFormReducer(state, { type: 'saveSucceeded', settings: loaded });
    expect(state.status).toBe('saved');
  });

  it('"saveFailed" moves to a retryable error state (AC9)', () => {
    let state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    state = settingsFormReducer(state, { type: 'submit' });
    state = settingsFormReducer(state, { type: 'saveFailed', message: 'Server error' });
    expect(state.status).toBe('error');
    expect(state.operationError).toBe('Server error');
  });

  it('editing after a save returns the form to the idle (editable) state (AC9)', () => {
    let state = settingsFormReducer(initialFormState(), { type: 'loaded', settings: loaded });
    state = settingsFormReducer(state, { type: 'submit' });
    state = settingsFormReducer(state, { type: 'saveSucceeded', settings: loaded });
    state = settingsFormReducer(state, { type: 'editField', patch: { threshold: 2 } });
    expect(state.status).toBe('idle');
  });

  it('initial defaults match the domain defaults', () => {
    expect(initialFormState().values).toEqual(defaultSettings());
  });
});
