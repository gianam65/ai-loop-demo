/**
 * Resource route backing the Admin settings client (`web/app/api.ts`).
 *
 * NOTE: This file is part of the Shopify app shell and imports the Remix runtime
 * and Shopify session authentication, which are provided by the official
 * `shopify app` template. It is intentionally EXCLUDED from this repo's
 * typecheck/lint gates (see tsconfig "exclude" and eslint ignores) because those
 * packages are only present once the app is scaffolded with the Shopify CLI.
 *
 * The business logic it calls (`getSettingsController()`) IS fully gated and
 * tested. This route is a thin transport adapter only.
 */
import { json, type LoaderFunctionArgs, type ActionFunctionArgs } from '@remix-run/node';
import { authenticate } from '../shopify.server';
import { getSettingsController } from '../server/container';

export async function loader({ request }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const result = await getSettingsController().handleGet(session.shop);
  return json(result.body, { status: result.status });
}

export async function action({ request }: ActionFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const body: unknown = await request.json();
  const result = await getSettingsController().handleSave(session.shop, body);
  return json(result.body, { status: result.status });
}
