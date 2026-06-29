/**
 * Admin settings form — a pure state machine. All form behavior (the four UI
 * states, validation, live preview) lives here so it is unit-testable without
 * React or Polaris. The React component is a thin renderer over this reducer.
 */
import { decideBadge, type BadgeDecision } from '../../src/domain/badge';
import { validateSettings, defaultSettings } from '../../src/domain/settings';
import type { BadgeSettings } from '../../src/shared/types';

export type FormStatus = 'loading' | 'idle' | 'saving' | 'saved' | 'error';

export type FieldErrors = Partial<Record<keyof BadgeSettings, string>>;

export interface FormState {
  /** Drives which of the four UI states renders. */
  status: FormStatus;
  values: BadgeSettings;
  /** Inline, per-field validation messages. */
  fieldErrors: FieldErrors;
  /** A load/save operation failure — shown as a retryable banner. */
  operationError: string | null;
  /** The inventory used to compute the live preview. */
  previewInventory: number;
  /** The current preview decision, recomputed on every relevant change. */
  preview: BadgeDecision;
}

export type FormAction =
  | { type: 'loaded'; settings: BadgeSettings }
  | { type: 'loadFailed'; message: string }
  | { type: 'editField'; patch: Partial<BadgeSettings> }
  | { type: 'submit' }
  | { type: 'saveSucceeded'; settings: BadgeSettings }
  | { type: 'saveFailed'; message: string }
  | { type: 'setPreviewInventory'; inventory: number };

const DEFAULT_PREVIEW_INVENTORY = 3;

/** Recompute the preview from the current values + preview inventory. */
function withPreview(state: FormState): FormState {
  return { ...state, preview: decideBadge(state.values, state.previewInventory) };
}

export function initialFormState(): FormState {
  return withPreview({
    status: 'loading',
    values: defaultSettings(),
    fieldErrors: {},
    operationError: null,
    previewInventory: DEFAULT_PREVIEW_INVENTORY,
    preview: { visible: false },
  });
}

export function settingsFormReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'loaded':
      return withPreview({
        ...state,
        status: 'idle',
        values: action.settings,
        fieldErrors: {},
        operationError: null,
      });

    case 'loadFailed':
      return { ...state, status: 'error', operationError: action.message };

    case 'editField': {
      const clearedErrors: FieldErrors = { ...state.fieldErrors };
      for (const key of Object.keys(action.patch) as Array<keyof BadgeSettings>) {
        delete clearedErrors[key];
      }
      return withPreview({
        ...state,
        // Editing reopens the form from a saved/error resting state.
        status: state.status === 'saved' || state.status === 'error' ? 'idle' : state.status,
        values: { ...state.values, ...action.patch },
        fieldErrors: clearedErrors,
        operationError: null,
      });
    }

    case 'submit': {
      const result = validateSettings(state.values);
      if (!result.ok) {
        const fieldErrors: FieldErrors = {};
        for (const error of result.errors) {
          fieldErrors[error.field] = error.message;
        }
        return { ...state, status: 'idle', fieldErrors };
      }
      return { ...state, status: 'saving', fieldErrors: {}, operationError: null };
    }

    case 'saveSucceeded':
      return withPreview({
        ...state,
        status: 'saved',
        values: action.settings,
        fieldErrors: {},
        operationError: null,
      });

    case 'saveFailed':
      return { ...state, status: 'error', operationError: action.message };

    case 'setPreviewInventory':
      return withPreview({ ...state, previewInventory: action.inventory });
  }
}
