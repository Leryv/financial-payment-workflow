import { ArrowRightOutlined, CheckOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusPill } from '../components/common/StatusPill';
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
    if (metrics.cashierQueue > 0 || metrics.approved > 0) return 1;
    return 0;
  }, [metrics]);

  const columns: ColumnsType<PreviewRow> = [
    {
      title: t.table.lptCode,
      key: 'lptCode',
      width: 150,
      render: (_, record) => (
        <span className="tabular-nums font-mono text-xs font-semibold text-text">
          {record.lpt.documentCode}
        </span>
      ),
    },
    {
      title: t.table.title,
      key: 'title',
      render: (_, record) => (
        <div className="min-w-[180px]">
          <div className="text-[13px] font-medium text-text">{record.lpt.title}</div>
          <div className="text-xs text-text-muted">{record.lpt.payeeLabel}</div>
        </div>
      ),
    },
    {
      title: t.table.amount,
      key: 'amount',
      align: 'right',
      width: 165,
      render: (_, record) => (
        <span className="tabular-nums font-mono text-xs font-semibold text-text">
          {formatIdr(record.lpt.amount, locale)}
        </span>
      ),
    },
    {
      title: t.table.voucherCode,
      key: 'voucherCode',
      width: 155,
      render: (_, record) =>
        record.voucher ? (
          <span className="tabular-nums font-mono text-xs font-semibold text-accent">
            {record.voucher.voucherCode}
          </span>
        ) : (
          <span className="text-xs text-text-muted">{t.table.notGenerated}</span>
        ),
    },
    {
      title: t.table.sapStatus,
      key: 'sapStatus',
      width: 185,
      render: (_, record) => {
        if (record.voucher?.sapState === 'integrated') {
          return <StatusPill tone="blue">{t.cashier.integratedTag}</StatusPill>;
        }
        if (record.voucher?.paymentState === 'paid') {
          return <StatusPill tone="cyan">{t.cashier.readyForSapTag}</StatusPill>;
        }
        if (record.voucher) {
          return <StatusPill tone="amber">{t.cashier.unpaidTag}</StatusPill>;
        }
        return <StatusPill tone="neutral">{t.cashier.inApprovalTag}</StatusPill>;
      },
    },
    {
      title: t.table.actions,
      key: 'actions',
      align: 'right',
      width: 100,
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
      num: '01',
      title: t.overview.quickTryStep1Title.replace(/^\d+\.\s*/, ''),
      desc: t.overview.quickTryStep1Desc,
      done: metrics.approved > 0,
      to: '/cashier',
    },
    {
      num: '02',
      title: t.overview.quickTryStep2Title.replace(/^\d+\.\s*/, ''),
      desc: t.overview.quickTryStep2Desc,
      done: metrics.readyForSap > 0 || metrics.integratedSap > 0,
      to: '/cashier',
    },
    {
      num: '03',
      title: t.overview.quickTryStep3Title.replace(/^\d+\.\s*/, ''),
      desc: t.overview.quickTryStep3Desc,
      done: metrics.integratedSap > 0,
      to: '/sap-posting',
    },
  ];

  const pipelineStages = [
    {
      num: '01',
      label: t.overview.kpiDraftLpts,
      stage: t.overview.stageLpt,
      count: metrics.inApproval,
      sub: t.overview.kpiSubDraft,
      to: '/cashier',
      active: activePipelineStep === 0,
    },
    {
      num: '02',
      label: t.overview.kpiCashierQueue,
      stage: t.overview.stageVoucher,
      count: metrics.cashierQueue,
      sub: `${t.overview.kpiSubCashier} · ${vouchers.length} total`,
      to: '/cashier',
      active: activePipelineStep === 1,
    },
    {
      num: '03',
      label: t.overview.kpiReadySap,
      stage: t.overview.stageCashier,
      count: metrics.readyForSap,
      sub: t.overview.kpiSubReadySap,
      to: '/sap-posting',
      active: activePipelineStep === 2,
    },
    {
      num: '04',
      label: t.overview.kpiIntegratedSap,
      stage: t.overview.stageSap,
      count: metrics.integratedSap,
      sub: t.overview.kpiSubIntegrated,
      to: '/sap-posting',
      active: activePipelineStep === 3,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Flat Editorial Ledger Header (directly on canvas) */}
      <header className="border-b border-border pb-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-1.5">
            <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-text-muted">
              {t.overview.eyebrow}
            </p>
            <h1 className="m-0 text-2xl font-semibold text-text sm:text-[26px]">
              {t.overview.title}
            </h1>
            <p className="m-0 text-sm leading-relaxed text-text-muted">
              {t.overview.subtitle}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <StatusPill tone="green">
              <span className="tabular-nums font-mono text-[11px]">
                1 LPT : 1 Voucher · {metrics.approved}:{vouchers.length}
              </span>
            </StatusPill>
            <Button
              type="primary"
              icon={<ArrowRightOutlined />}
              iconPosition="end"
              onClick={() => navigate('/cashier')}
            >
              {t.overview.previewAction}
            </Button>
          </div>
        </div>
      </header>

      {/* Slim Horizontal 3-Step Recruiter Quick-Try Task Strip */}
      <section
        aria-label={t.overview.quickTryTitle}
        className="overflow-hidden rounded-[6px] border border-border bg-surface"
      >
        <div className="flex items-center justify-between border-b border-border bg-surface-muted/40 px-4 py-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-text-muted">
            {t.overview.quickTryTitle}
          </span>
          <span className="tabular-nums font-mono text-[11px] text-text-muted">
            {quickTrySteps.filter((s) => s.done).length}/3
          </span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {quickTrySteps.map((step) => (
            <button
              key={step.num}
              type="button"
              onClick={() => navigate(step.to)}
              className="group flex w-full items-start gap-3 border-0 bg-surface px-4 py-3 text-left transition-colors hover:bg-surface-muted/50"
            >
              <span
                className={`tabular-nums mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] border font-mono text-[11px] font-semibold ${
                  step.done
                    ? 'border-[#a7f3d0] bg-[#ecfdf5] text-[#065f46] dark:border-[#14533d] dark:bg-[#09261d] dark:text-[#6ee7b7]'
                    : 'border-border bg-surface-muted text-text-muted'
                }`}
              >
                {step.done ? <CheckOutlined className="text-[10px]" /> : step.num}
              </span>
              <span className="min-w-0 flex-1 space-y-0.5">
                <span className="flex items-center justify-between gap-2 text-[13px] font-semibold text-text">
                  <span className="truncate">{step.title}</span>
                  <ArrowRightOutlined className="shrink-0 text-[10px] text-text-muted group-hover:text-accent" />
                </span>
                <span className="block text-xs leading-snug text-text-muted">{step.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Unified 4-Stage Connected Ledger Pipeline & Metric Strip */}
      <section aria-label={t.overview.pipelineTitle} className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="m-0 text-sm font-semibold text-text">{t.overview.pipelineTitle}</h2>
          <span className="font-mono text-[11px] text-text-muted">
            {t.overview.invariantBadge(metrics.approved, vouchers.length)}
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-[6px] border border-border bg-surface sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {pipelineStages.map((stage, idx) => (
            <button
              key={stage.num}
              type="button"
              onClick={() => navigate(stage.to)}
              className={`relative flex flex-col justify-between border-0 p-4 text-left transition-colors hover:bg-surface-muted/50 ${
                idx === 1 ? 'sm:border-l sm:border-border lg:border-l-0' : ''
              } ${idx === 3 ? 'sm:border-l sm:border-border lg:border-l-0' : ''} ${
                stage.active
                  ? 'bg-surface'
                  : 'bg-surface'
              }`}
            >
              {stage.active && (
                <span
                  className="absolute left-0 right-0 top-0 h-[2px] bg-[#183F6F] dark:bg-[#60A5FA]"
                  aria-hidden="true"
                />
              )}
              <div className="flex w-full items-center justify-between gap-2">
                <span className="tabular-nums font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-text-muted">
                  {stage.num} · {stage.stage}
                </span>
                {idx < pipelineStages.length - 1 && (
                  <ArrowRightOutlined
                    className="hidden text-[10px] text-text-muted/60 lg:inline"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="my-3 flex items-baseline gap-2">
                <span className="tabular-nums font-mono text-[28px] font-semibold leading-none text-text">
                  {stage.count}
                </span>
                <span className="text-xs font-medium text-text-muted">{stage.label}</span>
              </div>

              <p className="m-0 text-[11px] leading-snug text-text-muted">{stage.sub}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Quiet Editorial Confidentiality & Simulation Bar */}
      <ConfidentialityBanner showSimulationDisclaimer />

      {/* Single Fused Transaction Register Frame */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/40 px-4 py-3">
          <div>
            <h2 className="m-0 text-sm font-semibold text-text">{t.overview.previewTitle}</h2>
            <p className="m-0 mt-0.5 text-xs text-text-muted">{t.overview.pipelineSubtitle}</p>
          </div>
          <Button
            type="default"
            size="small"
            icon={<ArrowRightOutlined />}
            iconPosition="end"
            onClick={() => navigate('/cashier')}
          >
            {t.overview.previewAction}
          </Button>
        </div>
        <div className="ledger-table">
          <Table<PreviewRow>
            columns={columns}
            dataSource={rows}
            pagination={false}
            scroll={{ x: 760 }}
            size="middle"
          />
        </div>
      </section>

      <TransactionDetailDrawer
        open={inspectedLpt !== null}
        onClose={() => setInspectLptId(null)}
        lpt={inspectedLpt}
        voucher={inspectedVoucher}
      />
    </div>
  );
}
