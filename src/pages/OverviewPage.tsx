import {
  ArrowRightOutlined,
  AuditOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloudSyncOutlined,
  EyeOutlined,
  FileAddOutlined,
  FileProtectOutlined,
} from '@ant-design/icons';
import { Button, Card, Col, Row, Space, Statistic, Steps, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConfidentialityBanner } from '../components/workflow/ConfidentialityBanner';
import { TransactionDetailDrawer } from '../components/workflow/TransactionDetailDrawer';
import { TRANSLATIONS, formatIdr } from '../i18n/translations';
import { useAppSelector } from '../store';
import type { LptDocument, PaymentVoucher } from '../types/domain';

interface PreviewRow {
  key: string;
  lpt: LptDocument;
  voucher: PaymentVoucher | null;
}

export function OverviewPage() {
  const navigate = useNavigate();
  const locale = useAppSelector((state) => state.ui.locale);
  const lpts = useAppSelector((state) => state.workflow.lpts);
  const vouchers = useAppSelector((state) => state.workflow.vouchers);
  const t = TRANSLATIONS[locale];

  const [inspectLptId, setInspectLptId] = useState<string | null>(null);

  const metrics = useMemo(() => {
    const inApproval = lpts.filter((doc) => doc.approvalState === 'in_approval').length;
    const approved = lpts.filter((doc) => doc.approvalState === 'approved').length;
    const cashierQueue = vouchers.filter((v) => v.paymentState === 'unpaid').length;
    const readyForSap = vouchers.filter(
      (v) => v.paymentState === 'paid' && v.sapState === 'not_integrated',
    ).length;
    const integratedSap = vouchers.filter((v) => v.sapState === 'integrated').length;
    return { inApproval, approved, cashierQueue, readyForSap, integratedSap };
  }, [lpts, vouchers]);

  const rows: PreviewRow[] = useMemo(
    () =>
      lpts.map((lpt) => ({
        key: lpt.id,
        lpt,
        voucher: vouchers.find((v) => v.lptId === lpt.id) ?? null,
      })),
    [lpts, vouchers],
  );

  const inspectedLpt = useMemo(
    () => lpts.find((doc) => doc.id === inspectLptId) ?? null,
    [lpts, inspectLptId],
  );
  const inspectedVoucher = useMemo(
    () => (inspectedLpt ? (vouchers.find((v) => v.lptId === inspectedLpt.id) ?? null) : null),
    [vouchers, inspectedLpt],
  );

  const activePipelineStep = useMemo(() => {
    if (metrics.integratedSap > 0) return 3;
    if (metrics.readyForSap > 0) return 2;
    if (metrics.cashierQueue > 0) return 1;
    return 0;
  }, [metrics]);

  const columns: ColumnsType<PreviewRow> = [
    {
      title: t.table.lptCode,
      key: 'lptCode',
      render: (_, record) => (
        <span className="font-mono text-xs font-semibold">{record.lpt.documentCode}</span>
      ),
    },
    {
      title: t.table.title,
      key: 'title',
      render: (_, record) => (
        <div>
          <div className="font-medium text-text">{record.lpt.title}</div>
          <div className="text-xs text-text-muted">{record.lpt.payeeLabel}</div>
        </div>
      ),
    },
    {
      title: t.table.amount,
      key: 'amount',
      align: 'right',
      render: (_, record) => (
        <span className="font-mono text-xs font-semibold">
          {formatIdr(record.lpt.amount, locale)}
        </span>
      ),
    },
    {
      title: t.table.voucherCode,
      key: 'voucherCode',
      render: (_, record) =>
        record.voucher ? (
          <span className="font-mono text-xs font-semibold text-accent">
            {record.voucher.voucherCode}
          </span>
        ) : (
          <span className="text-xs text-text-muted">{t.table.notGenerated}</span>
        ),
    },
    {
      title: t.table.sapStatus,
      key: 'sapStatus',
      render: (_, record) => {
        if (record.voucher?.sapState === 'integrated') {
          return <Tag color="blue">{t.cashier.integratedTag}</Tag>;
        }
        if (record.voucher?.paymentState === 'paid') {
          return <Tag color="cyan">{t.cashier.readyForSapTag}</Tag>;
        }
        if (record.voucher) {
          return <Tag color="orange">{t.cashier.unpaidTag}</Tag>;
        }
        return <Tag color="gold">{t.cashier.inApprovalTag}</Tag>;
      },
    },
    {
      title: t.table.actions,
      key: 'actions',
      align: 'right',
      render: (_, record) => (
        <Button
          size="small"
          icon={<EyeOutlined />}
          onClick={() => setInspectLptId(record.lpt.id)}
        >
          {t.controls.inspect}
        </Button>
      ),
    },
  ];

  const quickTrySteps = [
    {
      key: 'step-1',
      title: t.overview.quickTryStep1Title,
      desc: t.overview.quickTryStep1Desc,
      icon: <FileAddOutlined />,
      done: metrics.approved > 0,
      to: '/cashier',
    },
    {
      key: 'step-2',
      title: t.overview.quickTryStep2Title,
      desc: t.overview.quickTryStep2Desc,
      icon: <AuditOutlined />,
      done: metrics.readyForSap > 0 || metrics.integratedSap > 0,
      to: '/cashier',
    },
    {
      key: 'step-3',
      title: t.overview.quickTryStep3Title,
      desc: t.overview.quickTryStep3Desc,
      icon: <CloudSyncOutlined />,
      done: metrics.integratedSap > 0,
      to: '/sap-posting',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Compact Corporate Hero Bar */}
      <div
        className="rounded-xl border border-border p-5 text-white shadow-sm sm:p-6"
        style={{
          background:
            'linear-gradient(125deg, var(--navy) 0%, var(--navy-deep) 68%, #1e4d86 100%)',
          borderTop: '3px solid #F59E0B',
        }}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-2">
            <p className="m-0 font-mono text-xs font-semibold uppercase tracking-wider text-amber">
              {t.overview.eyebrow}
            </p>
            <h1 className="m-0 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {t.overview.title}
            </h1>
            <p className="m-0 text-sm leading-relaxed text-slate-200">{t.overview.subtitle}</p>
          </div>
          <Space wrap className="shrink-0">
            <Tag
              color="gold"
              className="m-0 px-3 py-1 font-mono text-xs font-semibold"
            >
              {t.overview.invariantBadge(metrics.approved, vouchers.length)}
            </Tag>
            <Button
              type="primary"
              icon={<ArrowRightOutlined />}
              onClick={() => navigate('/cashier')}
            >
              {t.overview.previewAction}
            </Button>
          </Space>
        </div>
      </div>

      {/* Guided 3-step Recruiter Quick-Try Bar */}
      <Card
        size="small"
        title={
          <span className="text-sm font-semibold">{t.overview.quickTryTitle}</span>
        }
        className="border-border bg-surface"
      >
        <Row gutter={[12, 12]}>
          {quickTrySteps.map((step) => (
            <Col xs={24} md={8} key={step.key}>
              <button
                type="button"
                onClick={() => navigate(step.to)}
                className="flex h-full w-full flex-col items-start gap-1.5 rounded-lg border border-border bg-surface-muted/70 p-3 text-left transition hover:border-accent"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-text">
                    <span className="text-accent">{step.icon}</span>
                    {step.title}
                  </span>
                  {step.done ? (
                    <CheckCircleOutlined className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <ArrowRightOutlined className="text-xs text-text-muted" />
                  )}
                </div>
                <p className="m-0 text-xs leading-relaxed text-text-muted">{step.desc}</p>
              </button>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Interactive KPI Statistic Cards */}
      <Row gutter={[14, 14]}>
        <Col xs={24} sm={12} xl={6}>
          <button
            type="button"
            onClick={() => navigate('/cashier')}
            className="kpi-card w-full rounded-xl border border-border bg-surface p-4 text-left"
          >
            <Statistic
              title={t.overview.kpiDraftLpts}
              value={metrics.inApproval}
              prefix={<ClockCircleOutlined className="text-amber" />}
            />
            <p className="mb-0 mt-1 text-xs text-text-muted">{t.overview.kpiSubDraft}</p>
          </button>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <button
            type="button"
            onClick={() => navigate('/cashier')}
            className="kpi-card w-full rounded-xl border border-border bg-surface p-4 text-left"
          >
            <Statistic
              title={t.overview.kpiCashierQueue}
              value={metrics.cashierQueue}
              prefix={<AuditOutlined className="text-accent" />}
            />
            <p className="mb-0 mt-1 text-xs text-text-muted">{t.overview.kpiSubCashier}</p>
          </button>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <button
            type="button"
            onClick={() => navigate('/sap-posting')}
            className="kpi-card w-full rounded-xl border border-border bg-surface p-4 text-left"
          >
            <Statistic
              title={t.overview.kpiReadySap}
              value={metrics.readyForSap}
              prefix={<FileProtectOutlined className="text-cyan-600 dark:text-cyan-400" />}
            />
            <p className="mb-0 mt-1 text-xs text-text-muted">{t.overview.kpiSubReadySap}</p>
          </button>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <button
            type="button"
            onClick={() => navigate('/sap-posting')}
            className="kpi-card w-full rounded-xl border border-border bg-surface p-4 text-left"
          >
            <Statistic
              title={t.overview.kpiIntegratedSap}
              value={metrics.integratedSap}
              prefix={<CloudSyncOutlined className="text-emerald-600 dark:text-emerald-400" />}
            />
            <p className="mb-0 mt-1 text-xs text-text-muted">{t.overview.kpiSubIntegrated}</p>
          </button>
        </Col>
      </Row>

      {/* Strict Linear 1:1 Workflow Pipeline */}
      <Card
        title={t.overview.pipelineTitle}
        extra={
          <Tag color="blue" className="m-0">
            1 LPT : 1 Voucher
          </Tag>
        }
        className="border-border bg-surface"
      >
        <p className="mb-4 mt-0 text-sm text-text-muted">{t.overview.pipelineSubtitle}</p>
        <Steps
          current={activePipelineStep}
          responsive
          items={[
            {
              title: t.overview.stageLpt,
              description: `${t.overview.stageLptDesc} (${metrics.inApproval})`,
            },
            {
              title: t.overview.stageVoucher,
              description: `${t.overview.stageVoucherDesc} (${vouchers.length})`,
            },
            {
              title: t.overview.stageCashier,
              description: `${t.overview.stageCashierDesc} (${metrics.cashierQueue} / ${metrics.readyForSap})`,
            },
            {
              title: t.overview.stageSap,
              description: `${t.overview.stageSapDesc} (${metrics.integratedSap})`,
            },
          ]}
        />
      </Card>

      {/* Prominent Confidentiality & Simulation Disclaimer */}
      <ConfidentialityBanner showSimulationDisclaimer />

      {/* Transaction Register Preview */}
      <Card
        title={
          <Typography.Text strong className="text-base">
            {t.overview.previewTitle}
          </Typography.Text>
        }
        extra={
          <Button type="link" onClick={() => navigate('/cashier')}>
            {t.overview.previewAction} →
          </Button>
        }
        className="border-border bg-surface"
      >
        <Table<PreviewRow>
          columns={columns}
          dataSource={rows}
          pagination={false}
          scroll={{ x: 760 }}
          size="middle"
        />
      </Card>

      <TransactionDetailDrawer
        open={inspectedLpt !== null}
        onClose={() => setInspectLptId(null)}
        lpt={inspectedLpt}
        voucher={inspectedVoucher}
      />
    </div>
  );
}
