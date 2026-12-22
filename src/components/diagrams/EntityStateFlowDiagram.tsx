import type { DiagramMeta } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface EntityStateFlowDiagramProps {
  meta: DiagramMeta;
}

const NODES = [
  { label: 'LPT (1)', sub: 'in approval → approved', accent: false },
  { label: 'Voucher (1)', sub: '1:1 generated', accent: true },
  { label: 'Payment List', sub: 'unpaid → paid', accent: true },
  { label: 'Evidence', sub: 'Receipt attached', accent: false },
  { label: 'SAP', sub: 'Integrated on success', accent: true },
];

export function EntityStateFlowDiagram({ meta }: EntityStateFlowDiagramProps) {
  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 120"
        role="img"
        aria-labelledby="p02-entity-title"
        className="w-full min-w-[620px] max-w-full"
      >
        <title id="p02-entity-title">{meta.title}</title>
        <defs>
          <marker
            id="es-arrow"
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

        {NODES.map((node, idx) => {
          const x = 14 + idx * 162;
          return (
            <g key={node.label}>
              <rect
                x={x}
                y={22}
                width={138}
                height={70}
                rx={8}
                fill="var(--surface-muted)"
                stroke={node.accent ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={node.accent ? 1.5 : 1}
              />
              <text x={x + 69} y={53} textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">
                {node.label}
              </text>
              <text x={x + 69} y={72} textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                {node.sub}
              </text>
              {idx < NODES.length - 1 && (
                <line
                  x1={x + 138}
                  y1={57}
                  x2={x + 160}
                  y2={57}
                  stroke="var(--accent)"
                  strokeWidth="2"
                  markerEnd="url(#es-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}
