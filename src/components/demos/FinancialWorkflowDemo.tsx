import { CashierVoucherPanel } from './CashierVoucherPanel';
import { LptApprovalPanel } from './LptApprovalPanel';
import { WorkflowTimelinePanel } from './WorkflowTimelinePanel';
import { WorkflowToolbar } from './WorkflowToolbar';

interface FinancialWorkflowDemoProps {
  simulationDisclaimer: string;
  omittedBranchesNote: string;
}

export function FinancialWorkflowDemo({
  simulationDisclaimer,
  omittedBranchesNote,
}: FinancialWorkflowDemoProps) {
  return (
    <div className="space-y-6">
      <WorkflowToolbar
        simulationDisclaimer={simulationDisclaimer}
        omittedBranchesNote={omittedBranchesNote}
      />

      <div className="grid gap-5 xl:grid-cols-2">
        <LptApprovalPanel />
        <CashierVoucherPanel />
      </div>

      <WorkflowTimelinePanel />
    </div>
  );
}
