import type { DiagramMeta } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface WorkflowSwimlaneDiagramProps {
  meta: DiagramMeta;
}

export function WorkflowSwimlaneDiagram({ meta }: WorkflowSwimlaneDiagramProps) {
  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 300"
        role="img"
        aria-labelledby="p02-swimlane-title"
        className="w-full min-w-[640px] max-w-full"
      >
        <title id="p02-swimlane-title">{meta.title}</title>
        <defs>
          <marker
            id="sw-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Swimlane bands */}
        <rect x="10" y="10" width="800" height="64" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="24" y="47" fill="var(--text)" fontSize="11" fontWeight="600">Requester / Approver</text>

        <rect x="10" y="82" width="800" height="64" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="24" y="119" fill="var(--text)" fontSize="11" fontWeight="600">System (Laravel + SQL)</text>

        <rect x="10" y="154" width="800" height="64" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="24" y="191" fill="var(--text)" fontSize="11" fontWeight="600">Cashier Manager</text>

        <rect x="10" y="226" width="800" height="64" rx="6" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="24" y="263" fill="var(--text)" fontSize="11" fontWeight="600">SAP (ERP)</text>

        {/* Lane divider */}
        <line x1="168" y1="10" x2="168" y2="290" stroke="var(--border)" strokeWidth="1.5" />

        {/* Step 1: LPT Approved */}
        <rect x="184" y="20" width="142" height="44" rx="6" fill="var(--surface)" stroke="var(--accent)" />
        <text x="255" y="39" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600">1. Approve LPT</text>
        <text x="255" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="10">in approval → approved</text>

        <line x1="255" y1="64" x2="255" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sw-arrow)" />

        {/* Step 2: Generate 1:1 Voucher */}
        <rect x="184" y="92" width="176" height="44" rx="6" fill="var(--surface)" stroke="var(--accent)" />
        <text x="272" y="111" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600">2. Generate Voucher</text>
        <text x="272" y="126" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="600">Strict 1:1 rule</text>

        <line x1="360" y1="114" x2="394" y2="180" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sw-arrow)" />

        {/* Step 3: Payment List + Evidence + Mark Paid */}
        <rect x="396" y="164" width="194" height="44" rx="6" fill="var(--surface)" stroke="var(--accent)" />
        <text x="493" y="183" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600">3. Evidence &amp; Mark Paid</text>
        <text x="493" y="198" textAnchor="middle" fill="var(--text-muted)" fontSize="10">unpaid → paid + receipt</text>

        <line x1="590" y1="186" x2="624" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sw-arrow)" />

        {/* Step 4: Send to SAP */}
        <rect x="596" y="92" width="194" height="44" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="693" y="111" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600">4. REST API Integration</text>
        <text x="693" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Sync paid voucher</text>

        <line x1="693" y1="136" x2="693" y2="234" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sw-arrow)" />

        {/* Step 5: SAP Recorded */}
        <rect x="596" y="236" width="194" height="44" rx="6" fill="var(--surface)" stroke="var(--accent)" />
        <text x="693" y="255" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600">5. Integrated with SAP</text>
        <text x="693" y="270" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Recorded on success</text>
      </svg>
    </DiagramFigure>
  );
}
