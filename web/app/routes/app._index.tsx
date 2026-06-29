/**
 * Admin home route — mounts the settings page.
 *
 * NOTE: Part of the Shopify app shell (Remix + App Bridge Provider supplied by
 * the official `shopify app` template). Excluded from this repo's gates; see the
 * header note in `api.settings.ts`. The rendered component
 * (`SettingsPage`) and its client (`api.ts`) ARE gated and tested.
 */
import { SettingsPage } from '../SettingsPage';
import { createHttpSettingsApi } from '../api';

const api = createHttpSettingsApi('/api/settings');

export default function AppIndex() {
  return <SettingsPage api={api} />;
}
