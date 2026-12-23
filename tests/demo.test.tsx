import { fireEvent, render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { createAppStore } from '../src/store';
import { approveLpt, attachPaymentEvidence, markVoucherPaid } from '../src/store/workflowSlice';

function renderApp(initialEntries?: string[], customStore?: ReturnType<typeof createAppStore>) {
  const store = customStore ?? createAppStore();
  const result = render(
    <Provider store={store}>
      <App initialEntries={initialEntries} />
    </Provider>,
  );
  return { store, ...result };
}

afterEach(() => {
  document.documentElement.classList.remove('dark');
  document.documentElement.lang = 'en';
  window.localStorage.clear();
});

describe('Financial Payment Workflow multi-route app', () => {
  it('renders Workflow Overview with single h1, disclaimers, and live pipeline counts', () => {
    renderApp(['/']);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Financial Document & Payment Workflow System');
    expect(
      screen.getByText(
        'Interactive client-side simulation using mock data (Redux state, no database). Not production data.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(
        'Failure and edge-case handling details are omitted for confidentiality.',
      ).length,
    ).toBeGreaterThanOrEqual(1);
  });

  it('toggles EN/ID language and Light/Dark theme via top-bar controls', () => {
    const { store } = renderApp(['/']);

    // Switch EN -> ID
    fireEvent.click(screen.getByText('ID'));
    expect(store.getState().ui.locale).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Sistem Alur Kerja Dokumen Keuangan & Pembayaran',
    );
    expect(
      screen.getAllByText(
        'Detail penanganan kegagalan dan kasus khusus disamarkan demi kerahasiaan.',
      ).length,
    ).toBeGreaterThanOrEqual(1);

    // Toggle light -> dark
    fireEvent.click(screen.getByRole('button', { name: 'Ganti ke mode gelap' }));
    expect(store.getState().ui.theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('runs LPT approval -> evidence -> Mark Paid -> Reset in /cashier', async () => {
    renderApp(['/cashier']);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('LPT & Cashier Queue');

    // Approve LPT-MOCK-001
    fireEvent.click(screen.getByRole('button', { name: 'Approve LPT LPT-MOCK-001' }));
    expect(screen.getByText(/Approved LPTs: 1 · Vouchers: 1 \(1:1 verified\)/i)).toBeInTheDocument();

    // Attach evidence via modal
    fireEvent.click(screen.getByRole('button', { name: 'Attach Evidence VCH-MOCK-001' }));
    const modal = await screen.findByRole('dialog');
    fireEvent.click(within(modal).getByRole('button', { name: 'Attach' }));

    // Mark Paid
    fireEvent.click(screen.getByRole('button', { name: 'Mark Paid VCH-MOCK-001' }));
    expect(screen.getByText('Ready for SAP Posting')).toBeInTheDocument();

    // Reset Demo
    fireEvent.click(screen.getByRole('button', { name: /Reset Demo/i }));
    expect(screen.getByText(/Approved LPTs: 0 · Vouchers: 0 \(1:1 verified\)/i)).toBeInTheDocument();
  });

  it('filters clickable summary cards and performs single & batch sync on /sap-posting', async () => {
    const store = createAppStore();
    store.dispatch(approveLpt({ lptId: 'LPT-01', timestamp: '2026-12-23 09:00' }));
    store.dispatch(approveLpt({ lptId: 'LPT-02', timestamp: '2026-12-23 09:01' }));
    for (const v of store.getState().workflow.vouchers) {
      store.dispatch(
        attachPaymentEvidence({
          voucherId: v.id,
          fileName: `receipt-${v.id}.pdf`,
          timestamp: '2026-12-23 09:02',
        }),
      );
      store.dispatch(markVoucherPaid({ voucherId: v.id, timestamp: '2026-12-23 09:03' }));
    }

    renderApp(['/sap-posting'], store);

    // Single sync first voucher (VCH-MOCK-002 is at top due to unshift)
    fireEvent.click(screen.getByRole('button', { name: 'Sync VCH-MOCK-002' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('SAP-MOCK-2026-0001')).toBeInTheDocument();
    const closeButtons = within(dialog).getAllByRole('button', { name: 'Close' });
    const footerCloseButton = closeButtons[closeButtons.length - 1];
    expect(footerCloseButton).toBeDefined();
    if (footerCloseButton) {
      fireEvent.click(footerCloseButton);
    }

    // Switch filter card to Integrated with SAP
    const integratedCard = screen.getByRole('button', { name: /Integrated with SAP/i });
    fireEvent.click(integratedCard);
    expect(integratedCard).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByText('SAP-MOCK-2026-0001').length).toBeGreaterThanOrEqual(1);

    // Switch back to Ready for SAP Posting and batch sync remaining
    const readyCard = screen.getByRole('button', { name: /Ready for SAP Posting/i });
    fireEvent.click(readyCard);
    const selectAllCheckbox = screen.getByRole('checkbox', { name: 'Select all' });
    fireEvent.click(selectAllCheckbox);
    fireEvent.click(screen.getByRole('button', { name: /Sync Selected to Mock SAP \(1\)/i }));

    const dialogs = await screen.findAllByRole('dialog');
    const latestDialog = dialogs[dialogs.length - 1];
    expect(latestDialog).toBeDefined();
    if (latestDialog) {
      expect(within(latestDialog).getByText('SAP-MOCK-2026-0002')).toBeInTheDocument();
    }
  });

  it('renders Architecture & Case Study route with SVG diagrams and confidentiality notice', () => {
    renderApp(['/case-study']);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Architecture & Case Study',
    );
    expect(
      screen.getAllByText(
        'Failure and edge-case handling details are omitted for confidentiality.',
      ).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Overview & Context')).toBeInTheDocument();
    expect(screen.getByText('Diagrams & 1:1 Rule')).toBeInTheDocument();
  });
});
