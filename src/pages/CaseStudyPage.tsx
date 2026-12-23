import {
  CheckCircleOutlined,
  CodeOutlined,
  LockOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Card,
  Col,
  Collapse,
  Descriptions,
  Row,
  Space,
  Table,
  Tabs,
  Tag,
  Typography,
} from 'antd';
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
    <div className="space-y-5">
      <div>
        <p className="m-0 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          Project {project02.number} · {project02.shortTitle}
        </p>
        <h1 className="m-0 mt-1 text-2xl font-semibold tracking-tight text-text">{cs.title}</h1>
        <p className="mb-0 mt-1 max-w-3xl text-sm text-text-muted">{cs.subtitle}</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={17}>
          <Card className="border-border bg-surface">
            <Tabs
              defaultActiveKey="overview"
              items={[
                {
                  key: 'overview',
                  label: cs.tabOverview,
                  children: (
                    <div className="space-y-5">
                      <section className="space-y-2">
                        <Typography.Title level={4} className="!mb-1">
                          {cs.overviewHeading}
                        </Typography.Title>
                        {cs.overviewParagraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="m-0 max-w-prose text-sm leading-relaxed text-text-muted"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </section>

                      <section className="space-y-2">
                        <Typography.Title level={4} className="!mb-1">
                          {cs.contextHeading}
                        </Typography.Title>
                        <p className="m-0 max-w-prose text-sm text-text-muted">
                          {cs.businessContext}
                        </p>
                        <p className="m-0 max-w-prose text-sm text-text-muted">
                          {cs.problemSummary}
                        </p>
                      </section>

                      <section className="space-y-2">
                        <Typography.Title level={4} className="!mb-1">
                          {cs.knownFlowHeading}
                        </Typography.Title>
                        <ol className="m-0 max-w-prose list-decimal space-y-1.5 pl-5 text-sm text-text-muted">
                          {cs.knownWorkflow.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </section>

                      <Row gutter={[12, 12]}>
                        <Col xs={24} md={12}>
                          <Card size="small" title={cs.challengesHeading} className="h-full bg-surface-muted/40">
                            <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                              {cs.challenges.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </Card>
                        </Col>
                        <Col xs={24} md={12}>
                          <Card size="small" title={cs.approachHeading} className="h-full bg-surface-muted/40">
                            <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                              {cs.solutionApproach.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </Card>
                        </Col>
                      </Row>
                    </div>
                  ),
                },
                {
                  key: 'diagrams',
                  label: cs.tabDiagrams,
                  children: (
                    <div className="space-y-5">
                      <Alert
                        type="info"
                        showIcon
                        icon={<CheckCircleOutlined />}
                        message={cs.invariantHeading}
                        description={cs.invariantBody}
                      />
                      <WorkflowSwimlaneDiagram meta={project02.diagrams.swimlane} />
                      <EntityStateFlowDiagram meta={project02.diagrams.entityState} />
                      <Alert
                        type="warning"
                        showIcon
                        icon={<LockOutlined />}
                        message={t.disclaimers.omittedBranchesNote}
                      />
                    </div>
                  ),
                },
                {
                  key: 'stack',
                  label: cs.tabStack,
                  children: (
                    <div className="space-y-5">
                      <section className="space-y-2">
                        <Typography.Title level={4} className="!mb-1">
                          {cs.stackHeading}
                        </Typography.Title>
                        <Table<TechStackUsage>
                          rowKey="name"
                          columns={stackColumns}
                          dataSource={project02.caseStudyStack}
                          pagination={false}
                          size="small"
                        />
                      </section>

                      <section className="space-y-2">
                        <Typography.Title level={5} className="!mb-1">
                          {cs.simStackHeading}
                        </Typography.Title>
                        <Space size={[6, 6]} wrap>
                          {[
                            ...project02.simulationStack,
                            'Ant Design v5',
                            'React Router v6',
                          ].map((tech) => (
                            <Tag key={tech} color="blue">
                              {tech}
                            </Tag>
                          ))}
                        </Space>
                      </section>

                      <section className="space-y-2">
                        <Typography.Title level={4} className="!mb-1">
                          {cs.decisionsHeading}
                        </Typography.Title>
                        <Collapse
                          defaultActiveKey={[project02.decisions[0]?.id ?? '']}
                          items={project02.decisions.map((decision) => ({
                            key: decision.id,
                            label: (
                              <span className="font-semibold text-text">{decision.decision}</span>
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
                    <div className="space-y-5">
                      {project02.highlights.map((highlight) => (
                        <Card
                          key={highlight.title}
                          size="small"
                          title={
                            <span className="flex items-center gap-2">
                              <CodeOutlined />
                              {highlight.title}
                            </span>
                          }
                          extra={
                            highlight.codeLabel && <Tag className="m-0">{highlight.codeLabel}</Tag>
                          }
                          className="bg-surface-muted/30"
                        >
                          <p className="mb-3 mt-0 text-sm text-text-muted">{highlight.summary}</p>
                          {highlight.codeSnippet && (
                            <pre className="m-0 overflow-x-auto rounded-md border border-border bg-surface-muted p-4 text-xs leading-relaxed text-text">
                              <code>{highlight.codeSnippet}</code>
                            </pre>
                          )}
                        </Card>
                      ))}

                      <Row gutter={[12, 12]}>
                        <Col xs={24} md={12}>
                          <Card size="small" title={cs.limitationsHeading} className="h-full">
                            <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                              {cs.limitations.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </Card>
                        </Col>
                        <Col xs={24} md={12}>
                          <Card size="small" title={cs.learnedHeading} className="h-full">
                            <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                              {cs.whatILearned.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </Card>
                        </Col>
                      </Row>

                      <Alert
                        type="info"
                        showIcon
                        icon={<SafetyCertificateOutlined />}
                        message={cs.confidentialityHeading}
                        description={cs.confidentialityNote}
                      />
                    </div>
                  ),
                },
              ]}
            />
          </Card>
        </Col>

        <Col xs={24} xl={7}>
          <Card title={cs.atAGlanceHeading} className="border-border bg-surface">
            <Descriptions column={1} size="small" bordered>
              {visibleStatus && (
                <Descriptions.Item label="Status">{visibleStatus}</Descriptions.Item>
              )}
              {visibleContribution && (
                <Descriptions.Item label="Contribution">{visibleContribution}</Descriptions.Item>
              )}
              <Descriptions.Item label={cs.categoriesLabel}>
                <Space size={[4, 4]} wrap>
                  {project02.categories.map((cat) => (
                    <Tag key={cat} className="m-0 text-xs">
                      {cat}
                    </Tag>
                  ))}
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label={cs.stackHeading}>
                {project02.caseStudyStack.map((s) => s.name).join(', ')}
              </Descriptions.Item>
              <Descriptions.Item label={cs.availabilityLabel}>
                <span className="text-xs text-text-muted">{cs.availabilityNote}</span>
              </Descriptions.Item>
            </Descriptions>
            <Alert
              type="warning"
              showIcon
              className="mt-4"
              message={<span className="text-xs">{t.disclaimers.omittedBranchesNote}</span>}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
