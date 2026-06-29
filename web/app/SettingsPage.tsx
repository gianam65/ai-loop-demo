/**
 * Admin settings page (Shopify Polaris + App Bridge).
 *
 * This component is a thin renderer over the pure {@link settingsFormReducer}.
 * It handles only React concerns — effects (load/save) and Polaris markup — and
 * explicitly renders the four required UI states: loading, error, idle (form),
 * and success feedback. All decision logic lives in the reducer and the domain.
 */
import { useCallback, useEffect, useReducer } from 'react';
import {
  Badge,
  Banner,
  BlockStack,
  Box,
  Button,
  Card,
  Checkbox,
  FormLayout,
  InlineStack,
  Page,
  RangeSlider,
  Select,
  Spinner,
  Text,
  TextField,
} from '@shopify/polaris';
import { useAppBridge } from '@shopify/app-bridge-react';
import { ICONS, type Icon } from '../../src/shared/types';
import { initialFormState, settingsFormReducer } from './settingsForm';
import type { SettingsApi } from './api';

const ICON_GLYPHS: Record<Icon, string> = {
  none: '',
  fire: '🔥',
  check: '✅',
  cross: '❌',
  sparkle: '✨',
};

const ICON_OPTIONS = ICONS.map((icon) => ({
  label: icon === 'none' ? 'No icon' : `${ICON_GLYPHS[icon]} ${icon}`,
  value: icon,
}));

export interface SettingsPageProps {
  api: SettingsApi;
}

export function SettingsPage({ api }: SettingsPageProps): JSX.Element {
  const [state, dispatch] = useReducer(settingsFormReducer, undefined, initialFormState);
  const shopify = useAppBridge();

  const load = useCallback(() => {
    api
      .load()
      .then((settings) => dispatch({ type: 'loaded', settings }))
      .catch((error: unknown) =>
        dispatch({ type: 'loadFailed', message: messageOf(error, "We couldn't load your settings.") }),
      );
  }, [api]);

  // Load settings on mount.
  useEffect(() => {
    load();
  }, [load]);

  // Persist when the reducer enters the saving state.
  useEffect(() => {
    if (state.status !== 'saving') return;
    let active = true;
    api
      .save(state.values)
      .then((outcome) => {
        if (!active) return;
        if (outcome.ok) {
          dispatch({ type: 'saveSucceeded', settings: outcome.value });
          shopify?.toast?.show('Settings saved');
        } else {
          // Surface server-side validation as inline errors by re-submitting
          // the now-known-bad values is unnecessary; show a banner instead.
          dispatch({ type: 'saveFailed', message: outcome.errors[0]?.message ?? 'Invalid settings.' });
        }
      })
      .catch((error: unknown) => {
        if (active) dispatch({ type: 'saveFailed', message: messageOf(error, 'Saving failed.') });
      });
    return () => {
      active = false;
    };
    // Intentionally keyed on the status transition into 'saving'. `state.values`
    // was validated in the same render that set this status, so the closure
    // captures the correct values to persist.
  }, [state.status]);

  // ---- Loading state -------------------------------------------------------
  if (state.status === 'loading') {
    return (
      <Page title="Inventory Badge">
        <Card>
          <Box padding="400">
            <InlineStack gap="200" blockAlign="center">
              <Spinner accessibilityLabel="Loading settings" size="small" />
              <Text as="span" variant="bodyMd">
                Loading settings…
              </Text>
            </InlineStack>
          </Box>
        </Card>
      </Page>
    );
  }

  // ---- Error state (load/save failure) ------------------------------------
  if (state.status === 'error') {
    return (
      <Page title="Inventory Badge">
        <Banner
          title="Something went wrong"
          tone="critical"
          action={{ content: 'Retry', onAction: load }}
        >
          <p>{state.operationError ?? 'Please try again.'}</p>
        </Banner>
      </Page>
    );
  }

  // ---- Idle / saving / saved (the form) -----------------------------------
  const { values, fieldErrors, preview } = state;
  const saving = state.status === 'saving';

  return (
    <Page title="Inventory Badge" subtitle="Show an inventory badge on your product pages.">
      <BlockStack gap="400">
        {state.status === 'saved' && (
          <Banner title="Settings saved" tone="success" onDismiss={() => dispatch({ type: 'editField', patch: {} })} />
        )}

        <Card>
          <FormLayout>
            <Checkbox
              label="Enable badge"
              checked={values.enabled}
              onChange={(checked) => dispatch({ type: 'editField', patch: { enabled: checked } })}
            />
            <TextField
              label="Badge text"
              helpText="Use {inventory} to insert the current stock count."
              value={values.text}
              error={fieldErrors.text}
              onChange={(text) => dispatch({ type: 'editField', patch: { text } })}
              autoComplete="off"
            />
            <FormLayout.Group>
              <TextField
                label="Color"
                value={values.color}
                error={fieldErrors.color}
                onChange={(color) => dispatch({ type: 'editField', patch: { color } })}
                autoComplete="off"
              />
              <Select
                label="Icon"
                options={ICON_OPTIONS}
                value={values.icon}
                error={fieldErrors.icon}
                onChange={(icon) => dispatch({ type: 'editField', patch: { icon: icon as Icon } })}
              />
            </FormLayout.Group>
            <TextField
              label="Inventory threshold"
              type="number"
              min={0}
              helpText="Show the badge when inventory is at or below this number."
              value={String(values.threshold)}
              error={fieldErrors.threshold}
              onChange={(raw) => dispatch({ type: 'editField', patch: { threshold: toThreshold(raw) } })}
              autoComplete="off"
            />
            <InlineStack align="end">
              <Button variant="primary" loading={saving} onClick={() => dispatch({ type: 'submit' })}>
                Save
              </Button>
            </InlineStack>
          </FormLayout>
        </Card>

        <Card>
          <BlockStack gap="300">
            <Text as="h2" variant="headingMd">
              Live preview
            </Text>
            <RangeSlider
              label={`Sample inventory: ${state.previewInventory}`}
              min={0}
              max={20}
              value={state.previewInventory}
              onChange={(value) =>
                dispatch({ type: 'setPreviewInventory', inventory: Array.isArray(value) ? value[0] : value })
              }
            />
            <Box padding="400" borderColor="border" borderWidth="025" borderRadius="200">
              {preview.visible ? (
                <span style={{ color: preview.color, fontWeight: 600 }} data-testid="badge-preview">
                  {ICON_GLYPHS[preview.icon]} {preview.text}
                </span>
              ) : (
                <InlineStack gap="200" blockAlign="center">
                  <Badge tone="info">Hidden</Badge>
                  <Text as="span" tone="subdued" variant="bodySm">
                    No badge shows at this inventory level.
                  </Text>
                </InlineStack>
              )}
            </Box>
          </BlockStack>
        </Card>
      </BlockStack>
    </Page>
  );
}

/** Coerce a numeric text input to an integer; empty/NaN becomes 0. */
function toThreshold(raw: string): number {
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

function messageOf(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}
