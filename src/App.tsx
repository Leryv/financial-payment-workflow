import { AtAGlance } from './components/case-study/AtAGlance';
import { ConfidentialNote } from './components/case-study/ConfidentialNote';
import { DecisionRecordCard } from './components/case-study/DecisionRecordCard';
import { TableOfContents } from './components/case-study/TableOfContents';
import { FinancialWorkflowDemo } from './components/demos/FinancialWorkflowDemo';
import { EntityStateFlowDiagram } from './components/diagrams/EntityStateFlowDiagram';
import { WorkflowSwimlaneDiagram } from './components/diagrams/WorkflowSwimlaneDiagram';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { SkipLink } from './components/layout/SkipLink';
import { profile } from './data/profile';
import { project02 } from './data/project02';

export function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <SkipLink />
      <SiteHeader authorName={profile.name} caseStudyLabel={project02.shortTitle} />

      <main id="main-content" className="mx-auto max-w-page px-4 py-10 sm:px-6 sm:py-14">
        <header className="border-b border-border pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Project {project02.number} · Sanitized Case Study
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            {project02.title}
          </h1>
          <p className="mt-3 max-w-prose text-base text-text-muted sm:text-lg">
            {project02.summary}
          </p>
          <p className="mt-4 inline-block rounded-md border border-border bg-surface-muted px-3 py-1.5 text-xs text-text-muted">
            {project02.availabilityNote}
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-14">
            <section id="overview" aria-labelledby="overview-heading" className="space-y-4">
              <h2 id="overview-heading" className="text-2xl font-semibold tracking-tight text-text">
                Overview
              </h2>
              <div className="max-w-prose space-y-3 text-base text-text-muted">
                {project02.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section
              id="interactive-demo"
              aria-labelledby="demo-heading"
              className="space-y-4"
            >
              <div>
                <h2 id="demo-heading" className="text-2xl font-semibold tracking-tight text-text">
                  Interactive Redux Workflow Demo
                </h2>
                <p className="mt-1 max-w-prose text-sm text-text-muted">
                  Approve mock LPT documents to generate strict 1:1 vouchers, attach a mock payment receipt filename, mark vouchers Paid, and trigger simulated SAP integration.
                </p>
              </div>
              <FinancialWorkflowDemo
                simulationDisclaimer={project02.simulationDisclaimer}
                omittedBranchesNote={project02.omittedBranchesNote}
              />
            </section>

            <section
              id="workflow-context"
              aria-labelledby="workflow-context-heading"
              className="space-y-6"
            >
              <div className="space-y-2">
                <h2 id="workflow-context-heading" className="text-2xl font-semibold tracking-tight text-text">
                  Context &amp; Known Workflow
                </h2>
                <p className="max-w-prose text-base text-text-muted">
                  {project02.businessContext}
                </p>
                <p className="max-w-prose text-sm text-text-muted">
                  {project02.problemSummary}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-text">Known Forward Flow</h3>
                <ol className="mt-2 max-w-prose list-decimal space-y-2 pl-5 text-sm text-text-muted sm:text-base">
                  {project02.knownWorkflow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">Technical Challenges</h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project02.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">Solution Approach</h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project02.solutionApproach.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="diagrams" aria-labelledby="diagrams-heading" className="space-y-6">
              <h2 id="diagrams-heading" className="text-2xl font-semibold tracking-tight text-text">
                Workflow Diagrams
              </h2>
              <WorkflowSwimlaneDiagram meta={project02.diagrams.swimlane} />
              <EntityStateFlowDiagram meta={project02.diagrams.entityState} />
            </section>

            <section id="stack" aria-labelledby="stack-heading" className="space-y-4">
              <h2 id="stack-heading" className="text-2xl font-semibold tracking-tight text-text">
                Technology Stack
              </h2>
              <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                  <caption className="border-b border-border bg-surface-muted px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-text-muted">
                    Original Enterprise System Stack
                  </caption>
                  <thead className="bg-surface-muted/60 text-xs uppercase tracking-wide text-text-muted">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Technology</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Role in Workflow</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {project02.caseStudyStack.map((item) => (
                      <tr key={item.name}>
                        <td className="px-4 py-2.5 font-semibold text-text">{item.name}</td>
                        <td className="px-4 py-2.5 text-text-muted">{item.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="decisions" aria-labelledby="decisions-heading" className="space-y-5">
              <h2 id="decisions-heading" className="text-2xl font-semibold tracking-tight text-text">
                Important Technical Decisions
              </h2>
              <div className="space-y-4">
                {project02.decisions.map((item) => (
                  <DecisionRecordCard key={item.id} item={item} />
                ))}
              </div>
            </section>

            <section id="highlights" aria-labelledby="highlights-heading" className="space-y-6">
              <h2 id="highlights-heading" className="text-2xl font-semibold tracking-tight text-text">
                Implementation Highlights, Limitations &amp; Lessons
              </h2>

              {project02.highlights.map((highlight) => (
                <article
                  key={highlight.title}
                  className="rounded-lg border border-border bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-text">{highlight.title}</h3>
                    {highlight.codeLabel && (
                      <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-text-muted">
                        {highlight.codeLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 max-w-prose text-sm text-text-muted">{highlight.summary}</p>
                  {highlight.codeSnippet && (
                    <pre className="mt-4 overflow-x-auto rounded-md border border-border bg-surface-muted p-4 text-xs leading-relaxed text-text">
                      <code>{highlight.codeSnippet}</code>
                    </pre>
                  )}
                </article>
              ))}

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">Limitations</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project02.limitations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">What I Learned</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project02.whatILearned.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <ConfidentialNote note={project02.confidentialityNote} />
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <AtAGlance project={project02} />
            <TableOfContents items={project02.toc} />
          </aside>
        </div>
      </main>

      <SiteFooter profile={profile} />
    </div>
  );
}
