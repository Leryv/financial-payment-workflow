import { Collapse, Table, Tabs } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EntityStateFlowDiagram } from '../components/diagrams/EntityStateFlowDiagram';
import { WorkflowSwimlaneDiagram } from '../components/diagrams/WorkflowSwimlaneDiagram';
import { project02 } from '../data/project02';
import { TRANSLATIONS } from '../i18n/translations';
import { getVisibleContribution, getVisibleStatus } from '../lib/visibility';
import { useAppSelector } from '../store';
import type { TechStackUsage } from '../types/domain';

export function CaseStudyPage() {
  const locale = useAppSelector((state) => state.ui.locale);
  const t = TRANSLATIONS[locale];
  const cs = t.caseStudy;

  // Respect strict rule: hide unconfirmed status and contribution badges.
  const visibleStatus = getVisibleStatus(project02);
  const visibleContribution = getVisibleContribution(project02);

  const stackColumns: ColumnsType<TechStackUsage> = [
    {
      title: cs.stackTableTech,
      dataIndex: 'name',
      key: 'name',
      width: 220,
      render: (name: string) => <span className="font-semibold text-text">{name}</span>,
    },
    {
      title: cs.stackTableRole,
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => <span className="text-text-muted">{role}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Flat Editorial Header */}
      <header className="space-y-1.5 border-b border-border pb-4">
        <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-text-muted">
          Project {project02.number} · {project02.shortTitle}
        </p>
        <h1 className="m-0 text-2xl font-semibold text-text">{cs.title}</h1>
        <p className="m-0 max-w-3xl text-sm text-text-muted">{cs.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Main Case Study Document Frame */}
        <div className="overflow-hidden rounded-[6px] border border-border bg-surface px-5 py-3 xl:col-span-8">
          <Tabs
            defaultActiveKey="overview"
            items={[
              {
                key: 'overview',
                label: cs.tabOverview,
                children: (
                  <div className="space-y-6 pb-3">
                    <section className="space-y-2">
                      <h2 className="m-0 text-base font-semibold text-text">
                        {cs.overviewHeading}
                      </h2>
                      {cs.overviewParagraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="m-0 max-w-prose text-sm leading-relaxed text-text-muted"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </section>

                    <section className="space-y-2 border-t border-border pt-5">
                      <h2 className="m-0 text-base font-semibold text-text">
                        {cs.contextHeading}
                      </h2>
                      <p className="m-0 max-w-prose text-sm leading-relaxed text-text-muted">
                        {cs.businessContext}
                      </p>
                      <p className="m-0 max-w-prose text-sm leading-relaxed text-text-muted">
                        {cs.problemSummary}
                      </p>
                    </section>

                    <section className="space-y-2 border-t border-border pt-5">
                      <h2 className="m-0 text-base font-semibold text-text">
                        {cs.knownFlowHeading}
                      </h2>
                      <ol className="m-0 max-w-prose list-decimal space-y-1.5 pl-5 text-sm text-text-muted">
                        {cs.knownWorkflow.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </section>

                    <div className="grid grid-cols-1 overflow-hidden rounded-[6px] border border-border md:grid-cols-2 md:divide-x md:divide-border">
                      <div className="space-y-2 bg-surface-muted/25 p-4">
                        <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.04em] text-text-muted">
                          {cs.challengesHeading}
                        </h3>
                        <ul className="m-0 list-disc space-y-1.5 pl-4 text-sm text-text-muted">
                          {cs.challenges.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2 border-t border-border bg-surface-muted/25 p-4 md:border-t-0">
                        <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.04em] text-text-muted">
                          {cs.approachHeading}
                        </h3>
                        <ul className="m-0 list-disc space-y-1.5 pl-4 text-sm text-text-muted">
                          {cs.solutionApproach.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: 'diagrams',
                label: cs.tabDiagrams,
                children: (
                  <div className="space-y-5 pb-3">
                    <div className="border-l-2 border-emerald-600 pl-3 text-sm dark:border-emerald-400">
                      <p className="m-0 font-semibold text-text">{cs.invariantHeading}</p>
                      <p className="m-0 mt-0.5 text-xs leading-relaxed text-text-muted">
                        {cs.invariantBody}
                      </p>
                    </div>
                    <WorkflowSwimlaneDiagram meta={project02.diagrams.swimlane} />
                    <EntityStateFlowDiagram meta={project02.diagrams.entityState} />
                    <p className="m-0 border-l-2 border-border pl-3 text-xs text-text-muted">
                      {t.disclaimers.omittedBranchesNote}
                    </p>
                  </div>
                ),
              },
              {
                key: 'stack',
                label: cs.tabStack,
                children: (
                  <div className="space-y-6 pb-3">
                    <section className="space-y-2.5">
                      <h2 className="m-0 text-base font-semibold text-text">{cs.stackHeading}</h2>
                      <div className="ledger-table overflow-hidden rounded-[6px] border border-border">
                        <Table<TechStackUsage>
                          rowKey="name"
                          columns={stackColumns}
                          dataSource={project02.caseStudyStack}
                          pagination={false}
                          size="small"
                        />
                      </div>
                    </section>

                    <section className="space-y-2">
                      <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.04em] text-text-muted">
                        {cs.simStackHeading}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          ...project02.simulationStack,
                          'Ant Design v5',
                          'React Router v6',
                        ].map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[4px] border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-medium text-text"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-2.5">
                      <h2 className="m-0 text-base font-semibold text-text">
                        {cs.decisionsHeading}
                      </h2>
                      <Collapse
                        defaultActiveKey={[project02.decisions[0]?.id ?? '']}
                        items={project02.decisions.map((decision) => ({
                          key: decision.id,
                          label: (
                            <span className="text-[13px] font-semibold text-text">
                              {decision.decision}
                            </span>
                          ),
                          children: (
                            <div className="space-y-2 text-sm text-text-muted">
                              <p className="m-0">
                                <strong className="text-text">{cs.decContext}:</strong>{' '}
                                {decision.context}
                              </p>
                              <div>
                                <strong className="text-text">{cs.decAlternatives}:</strong>
                                <ul className="mb-0 mt-1 list-disc pl-5">
                                  {decision.alternatives.map((alt) => (
                                    <li key={alt}>{alt}</li>
                                  ))}
                                </ul>
                              </div>
                              <p className="m-0">
                                <strong className="text-text">{cs.decWhy}:</strong> {decision.why}
                              </p>
                              <p className="m-0">
                                <strong className="text-text">{cs.decTradeOff}:</strong>{' '}
                                {decision.tradeOff}
                              </p>
                            </div>
                          ),
                        }))}
                      />
                    </section>
                  </div>
                ),
              },
              {
                key: 'highlights',
                label: cs.tabHighlights,
                children: (
                  <div className="space-y-5 pb-3">
                    {project02.highlights.map((highlight) => (
                      <section
                        key={highlight.title}
                        className="overflow-hidden rounded-[6px] border border-border bg-surface"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/40 px-4 py-2.5">
                          <h3 className="m-0 text-sm font-semibold text-text">
                            {highlight.title}
                          </h3>
                          {highlight.codeLabel && (
                            <span className="rounded-[4px] border border-border bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-text-muted">
                              {highlight.codeLabel}
                            </span>
                          )}
                        </div>
                        <div className="space-y-3 p-4">
                          <p className="m-0 text-sm text-text-muted">{highlight.summary}</p>
                          {highlight.codeSnippet && (
                            <pre className="m-0 overflow-x-auto rounded-[4px] border border-border bg-surface-muted p-3.5 text-xs leading-relaxed text-text">
                              <code>{highlight.codeSnippet}</code>
                            </pre>
                          )}
                        </div>
                      </section>
                    ))}

                    <div className="grid grid-cols-1 overflow-hidden rounded-[6px] border border-border md:grid-cols-2 md:divide-x md:divide-border">
                      <div className="space-y-2 p-4">
                        <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.04em] text-text-muted">
                          {cs.limitationsHeading}
                        </h3>
                        <ul className="m-0 list-disc space-y-1.5 pl-4 text-sm text-text-muted">
                          {cs.limitations.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2 border-t border-border p-4 md:border-t-0">
                        <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.04em] text-text-muted">
                          {cs.learnedHeading}
                        </h3>
                        <ul className="m-0 list-disc space-y-1.5 pl-4 text-sm text-text-muted">
                          {cs.whatILearned.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-l-2 border-border pl-3">
                      <p className="m-0 text-xs font-semibold text-text">
                        {cs.confidentialityHeading}
                      </p>
                      <p className="m-0 mt-0.5 text-xs leading-relaxed text-text-muted">
                        {cs.confidentialityNote}
                      </p>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>

        {/* At a Glance Ledger Metadata Sheet */}
        <aside className="self-start overflow-hidden rounded-[6px] border border-border bg-surface xl:col-span-4">
          <div className="border-b border-border bg-surface-muted/40 px-4 py-3">
            <h2 className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.05em] text-text-muted">
              {cs.atAGlanceHeading}
            </h2>
          </div>
          <dl className="m-0 divide-y divide-border text-xs">
            <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
              <dt className="font-medium text-text-muted">Ref</dt>
              <dd className="tabular-nums col-span-2 m-0 font-mono font-semibold text-text">
                PRJ-{project02.number}
              </dd>
            </div>
            {visibleStatus && (
              <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                <dt className="font-medium text-text-muted">Status</dt>
                <dd className="col-span-2 m-0 font-medium text-text">{visibleStatus}</dd>
              </div>
            )}
            {visibleContribution && (
              <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                <dt className="font-medium text-text-muted">Contribution</dt>
                <dd className="col-span-2 m-0 font-medium text-text">{visibleContribution}</dd>
              </div>
            )}
            <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
              <dt className="font-medium text-text-muted">Invariant</dt>
              <dd className="tabular-nums col-span-2 m-0 font-mono text-text">
                1 LPT : 1 Voucher
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
              <dt className="font-medium text-text-muted">{cs.categoriesLabel}</dt>
              <dd className="col-span-2 m-0 flex flex-wrap gap-1">
                {project02.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-[4px] border border-border bg-surface-muted px-1.5 py-0.5 text-[11px] text-text"
                  >
                    {cat}
                  </span>
                ))}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
              <dt className="font-medium text-text-muted">{cs.stackHeading}</dt>
              <dd className="col-span-2 m-0 text-text">
                {project02.caseStudyStack.map((s) => s.name).join(', ')}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
              <dt className="font-medium text-text-muted">{cs.availabilityLabel}</dt>
              <dd className="col-span-2 m-0 leading-relaxed text-text-muted">
                {cs.availabilityNote}
              </dd>
            </div>
          </dl>
          <div className="border-t border-border bg-surface-muted/25 px-4 py-3">
            <p className="m-0 border-l-2 border-amber pl-2.5 text-[11px] leading-relaxed text-text-muted">
              {t.disclaimers.omittedBranchesNote}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
