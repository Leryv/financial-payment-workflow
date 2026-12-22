import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { createAppStore } from '../src/store';

function renderApp() {
  const store = createAppStore();
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
  return { store };
}

describe('Project 02 interactive app', () => {
  it('renders single h1, disclaimer, and omitted edge-case note', () => {
    renderApp();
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

  it('approves LPT, attaches evidence, marks Paid, syncs to SAP, and resets mock data', async () => {
    const user = userEvent.setup();
    renderApp();

    // Step 1: Approve LPT-MOCK-001
    await user.click(screen.getByRole('button', { name: 'Approve LPT LPT-MOCK-001' }));
    expect(screen.getByText(/Approved LPTs: 1 · Vouchers: 1 \(1:1 verified\)/i)).toBeInTheDocument();

    // Step 2: Attach mock receipt filename and mark Paid
    await user.click(screen.getByRole('button', { name: 'Attach Evidence' }));
    await user.click(screen.getByRole('button', { name: 'Mark as Paid' }));
    expect(screen.getByText(/marked Paid and ready to sync to SAP/i)).toBeInTheDocument();

    // Step 3: Trigger SAP integration
    await user.click(screen.getByRole('button', { name: 'Sync to SAP' }));
    expect(screen.getByText(/SAP Integrated: 1/i)).toBeInTheDocument();

    // Reset mock data
    await user.click(screen.getByRole('button', { name: 'Reset Mock Data' }));
    expect(screen.getByText(/Approved LPTs: 0 · Vouchers: 0 \(1:1 verified\)/i)).toBeInTheDocument();
  });
});
