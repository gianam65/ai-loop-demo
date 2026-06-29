// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent, cleanup } from '@testing-library/react';
import type { ReactNode } from 'react';
import { SettingsPage } from './SettingsPage';
import type { SettingsApi } from './api';
import type { BadgeSettings } from '../../src/shared/types';

// Lightweight stand-ins for Polaris so the test asserts OUR state logic, not
// Polaris internals. Each renders its semantic essentials.
vi.mock('@shopify/polaris', () => {
  const Pass = ({ children }: { children?: ReactNode }) => <div>{children}</div>;
  return {
    Page: ({ title, children }: { title?: string; children?: ReactNode }) => (
      <div>
        <h1>{title}</h1>
        {children}
      </div>
    ),
    Card: Pass,
    Box: Pass,
    BlockStack: Pass,
    InlineStack: Pass,
    FormLayout: Object.assign(Pass, { Group: Pass }),
    Text: ({ children }: { children?: ReactNode }) => <span>{children}</span>,
    Badge: ({ children }: { children?: ReactNode }) => <span>{children}</span>,
    Spinner: ({ accessibilityLabel }: { accessibilityLabel?: string }) => <span>{accessibilityLabel}</span>,
    Banner: ({ title, children, action }: { title?: string; children?: ReactNode; action?: { content: string; onAction: () => void } }) => (
      <section aria-label="banner">
        <strong>{title}</strong>
        {children}
        {action && <button onClick={action.onAction}>{action.content}</button>}
      </section>
    ),
    Button: ({ children, onClick, loading }: { children?: ReactNode; onClick?: () => void; loading?: boolean }) => (
      <button onClick={onClick} disabled={loading}>
        {children}
      </button>
    ),
    Checkbox: ({ label }: { label: string }) => <label>{label}</label>,
    TextField: ({ label }: { label: string }) => <label>{label}</label>,
    Select: ({ label }: { label: string }) => <label>{label}</label>,
    RangeSlider: ({ label }: { label: string }) => <label>{label}</label>,
  };
});

vi.mock('@shopify/app-bridge-react', () => ({
  useAppBridge: () => ({ toast: { show: vi.fn() } }),
}));

const settings: BadgeSettings = {
  enabled: true,
  text: 'Only {inventory} left',
  color: '#d72c0d',
  icon: 'fire',
  threshold: 5,
};

function fakeApi(overrides: Partial<SettingsApi> = {}): SettingsApi {
  return {
    load: vi.fn().mockResolvedValue(settings),
    save: vi.fn().mockResolvedValue({ ok: true, value: settings }),
    ...overrides,
  };
}

describe('SettingsPage', () => {
  beforeEach(() => cleanup());

  it('renders a loading indicator while settings are loading (AC9)', () => {
    // load never resolves → stays in loading state
    render(<SettingsPage api={fakeApi({ load: () => new Promise<BadgeSettings>(() => {}) })} />);
    expect(screen.getByText('Loading settings…')).toBeTruthy();
  });

  it('renders an error banner with a Retry action when loading fails (AC9)', async () => {
    const api = fakeApi({ load: vi.fn().mockRejectedValue(new Error('Network down')) });
    render(<SettingsPage api={api} />);
    await waitFor(() => expect(screen.getByText('Network down')).toBeTruthy());
    expect(screen.getByText('Retry')).toBeTruthy();
  });

  it('retry re-invokes the load API (AC9)', async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce(settings);
    render(<SettingsPage api={fakeApi({ load })} />);
    await waitFor(() => expect(screen.getByText('Retry')).toBeTruthy());
    fireEvent.click(screen.getByText('Retry'));
    await waitFor(() => expect(screen.getByText('Live preview')).toBeTruthy());
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('renders the form and live preview once loaded (AC9)', async () => {
    render(<SettingsPage api={fakeApi()} />);
    await waitFor(() => expect(screen.getByText('Live preview')).toBeTruthy());
    expect(screen.getByText('Badge text')).toBeTruthy();
    expect(screen.getByTestId('badge-preview').textContent).toContain('Only 3 left');
  });

  it('shows success feedback after saving (AC9)', async () => {
    render(<SettingsPage api={fakeApi()} />);
    await waitFor(() => expect(screen.getByText('Save')).toBeTruthy());
    fireEvent.click(screen.getByText('Save'));
    await waitFor(() => expect(screen.getByText('Settings saved')).toBeTruthy());
  });
});
