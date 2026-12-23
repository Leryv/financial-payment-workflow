import { CloudSyncOutlined, EyeOutlined, SyncOutlined } from '@ant-design/icons';
import { Alert, Button, Empty, Modal, Space, Table, Typography, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Key } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { StatusPill } from '../components/common/StatusPill';
import { ConfidentialityBanner } from '../components/workflow/ConfidentialityBanner';
import { TransactionDetailDrawer } from '../components/workflow/TransactionDetailDrawer';
import { TRANSLATIONS, formatIdr } from '../i18n/translations';
import { useAppDispatch, useAppSelector } from '../store';
import {
  batchSyncVouchersToSap,
  clearActionNotice,
  clearLastSapSyncResults,
  syncVoucherToSap,
} from '../store/workflowSlice';
import type { PaymentVoucher, SapSyncResultItem } from '../types/domain';

type PostingFilter = 'ready' | 'integrated';

function nowTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours(),
  )}:${pad(now.getMinutes())}`;
}

export function SapPostingPage() {
  const dispatch = useAppDispatch();
  const locale = useAppSelector((state) => state.ui.locale);
  const { lpts, vouchers, events, actionNotice, lastSapSyncResults } = useAppSelector(
    (state) => state.workflow,
  );
  const t = TRANSLATIONS[locale];
  const [messageApi, contextHolder] = message.useMessage();

  const [filterMode, setFilterMode] = useState<PostingFilter>('ready');
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([]);
  const [inspectLptId, setInspectLptId] = useState<string | null>(null);

  useEffect(() => {
    if (actionNotice) {
      void messageApi.success(actionNotice);
      dispatch(clearActionNotice());
    }
  }, [actionNotice, dispatch, messageApi]);

  const readyVouchers = useMemo(
    () => vouchers.filter((v) => v.paymentState === 'paid' && v.sapState === 'not_integrated'),
    [vouchers],
  );
  const integratedVouchers = useMemo(
    () => vouchers.filter((v) => v.sapState === 'integrated'),
    [vouchers],
  );

  const readyTotalAmount = useMemo(
    () => readyVouchers.reduce((sum, v) => sum + v.amount, 0),
    [readyVouchers],
  );
  const integratedTotalAmount = useMemo(
    () => integratedVouchers.reduce((sum, v) => sum + v.amount, 0),
    [integratedVouchers],
  );

  const displayedVouchers = filterMode === 'ready' ? readyVouchers : integratedVouchers;

  const inspectedLpt = useMemo(
    () => lpts.find((doc) => doc.id === inspectLptId) ?? null,
    [lpts, inspectLptId],
  );
  const inspectedVoucher = useMemo(
    () => (inspectedLpt ? (vouchers.find((v) => v.lptId === inspectedLpt.id) ?? null) : null),
    [vouchers, inspectedLpt],
  );

  const handleSingleSync = (voucherId: string) => {
    dispatch(
      syncVoucherToSap({
        voucherId,
        triggeredBy: 'integration.service',
        timestamp: nowTimestamp(),
      }),
    );
    setSelectedRowKeys((prev) => prev.filter((k) => k !== voucherId));
  };

  const handleBatchSync = () => {
    const voucherIds = selectedRowKeys.map(String);
    if (voucherIds.length === 0) return;
    dispatch(
      batchSyncVouchersToSap({
        voucherIds,
        triggeredBy: 'integration.service',
        timestamp: nowTimestamp(),
      }),
    );
    setSelectedRowKeys([]);
  };

  const columns: ColumnsType<PaymentVoucher> = [
    {
      title: t.table.voucherCode,
      key: 'voucherCode',
      width: 165,
      render: (_, v) => (
        <div>
          <div className="tabular-nums font-mono text-xs font-semibold text-accent">
            {v.voucherCode}
          </div>
          <div className="tabular-nums font-mono text-[11px] text-text-muted">← {v.lptCode}</div>
        </div>
      ),
    },
    {
      title: t.table.title,
      key: 'title',
      render: (_, v) => (
        <div className="min-w-[180px]">
          <div className="text-[13px] font-medium text-text">{v.title}</div>
          <div className="text-xs text-text-muted">{v.payeeLabel}</div>
        </div>
      ),
    },
    {
      title: t.table.amount,
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      width: 160,
      render: (amount: number) => (
        <span className="tabular-nums font-mono text-xs font-semibold text-text">
          {formatIdr(amount, locale)}
        </span>
      ),
    },
    {
      title: t.table.sapDocId,
      key: 'sapDocId',
      width: 185,
      render: (_, v) =>
        v.sapDocumentId ? (
          <span className="tabular-nums font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {v.sapDocumentId}
          </span>
        ) : (
          <span className="text-xs text-text-muted">{t.table.notSynced}</span>
        ),
    },
    {
      title: t.table.sapStatus,
      key: 'sapState',
      width: 175,
      render: (_, v) =>
        v.sapState === 'integrated' ? (
          <StatusPill tone="blue">{t.sap.alreadySyncedTag}</StatusPill>
        ) : (
          <StatusPill tone="cyan">{t.sap.readyCardTitle}</StatusPill>
        ),
    },
    {
      title: t.table.actions,
      key: 'actions',
      align: 'right',
      width: 150,
      render: (_, v) => (
        <Space size={6}>
          {v.sapState !== 'integrated' && (
            <Button
              size="small"
              type="primary"
              icon={<SyncOutlined />}
              aria-label={`${t.sap.singleSyncBtn} ${v.voucherCode}`}
              onClick={() => handleSingleSync(v.id)}
            >
              {t.sap.singleSyncBtn}
            </Button>
          )}
          <Button
            size="small"
            icon={<EyeOutlined />}
            aria-label={`${t.controls.inspect} ${v.voucherCode}`}
            onClick={() => setInspectLptId(v.lptId)}
          />
        </Space>
      ),
    },
  ];

  const resultColumns: ColumnsType<SapSyncResultItem> = [
    {
      title: t.sap.resultDocIdCol,
      dataIndex: 'sapDocumentId',
      key: 'sapDocumentId',
      render: (id: string) => (
        <span className="tabular-nums font-mono text-xs font-semibold text-accent">{id}</span>
      ),
    },
    {
      title: t.sap.resultVoucherCol,
      dataIndex: 'voucherCode',
      key: 'voucherCode',
      render: (code: string) => <span className="tabular-nums font-mono text-xs">{code}</span>,
    },
    {
      title: t.sap.resultLptCol,
      dataIndex: 'lptCode',
      key: 'lptCode',
      render: (code: string) => <span className="tabular-nums font-mono text-xs">{code}</span>,
    },
    {
      title: t.sap.resultTimestampCol,
      dataIndex: 'syncedAt',
      key: 'syncedAt',
      render: (ts: string) => (
        <span className="tabular-nums font-mono text-xs text-text-muted">{ts}</span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {contextHolder}

      {/* Flat Editorial Header */}
      <header className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="m-0 text-2xl font-semibold text-text">{t.sap.title}</h1>
          <p className="m-0 max-w-3xl text-sm text-text-muted">{t.sap.subtitle}</p>
        </div>
        <StatusPill tone="amber" className="self-start sm:self-auto">
          {t.brand.simulationBadge}
        </StatusPill>
      </header>

      {/* Fused 2-Segment Ledger Filter Switcher + Posting Table Frame */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="grid grid-cols-1 divide-y divide-border border-b border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          <button
            type="button"
            aria-pressed={filterMode === 'ready'}
            onClick={() => {
              setFilterMode('ready');
              setSelectedRowKeys([]);
            }}
            className={`relative flex flex-col justify-between gap-2 border-0 p-4 text-left transition-colors ${
              filterMode === 'ready'
                ? 'bg-surface'
                : 'bg-surface-muted/45 hover:bg-surface-muted/70'
            }`}
          >
            {filterMode === 'ready' && (
              <span
                className="absolute left-0 right-0 top-0 h-[2px] bg-[#1D4ED8] dark:bg-[#60A5FA]"
                aria-hidden="true"
              />
            )}
            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.04em] text-text-muted">
                {t.sap.readyCardTitle}
              </span>
              {filterMode === 'ready' && (
                <StatusPill tone="cyan">{t.sap.filterActiveHint}</StatusPill>
              )}
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="tabular-nums font-mono text-[26px] font-semibold leading-none text-text">
                {readyVouchers.length}
              </span>
              <span className="tabular-nums font-mono text-xs font-semibold text-text">
                {formatIdr(readyTotalAmount, locale)}
              </span>
            </div>
            <span className="text-xs text-text-muted">{t.sap.readyCardDesc}</span>
          </button>

          <button
            type="button"
            aria-pressed={filterMode === 'integrated'}
            onClick={() => {
              setFilterMode('integrated');
              setSelectedRowKeys([]);
            }}
            className={`relative flex flex-col justify-between gap-2 border-0 p-4 text-left transition-colors ${
              filterMode === 'integrated'
                ? 'bg-surface'
                : 'bg-surface-muted/45 hover:bg-surface-muted/70'
            }`}
          >
            {filterMode === 'integrated' && (
              <span
                className="absolute left-0 right-0 top-0 h-[2px] bg-[#1D4ED8] dark:bg-[#60A5FA]"
                aria-hidden="true"
              />
            )}
            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.04em] text-text-muted">
                {t.sap.integratedCardTitle}
              </span>
              {filterMode === 'integrated' && (
                <StatusPill tone="blue">{t.sap.filterActiveHint}</StatusPill>
              )}
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="tabular-nums font-mono text-[26px] font-semibold leading-none text-text">
                {integratedVouchers.length}
              </span>
              <span className="tabular-nums font-mono text-xs font-semibold text-text">
                {formatIdr(integratedTotalAmount, locale)}
              </span>
            </div>
            <span className="text-xs text-text-muted">{t.sap.integratedCardDesc}</span>
          </button>
        </div>

        {/* Table Toolbar Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/30 px-4 py-2.5">
          <h2 className="m-0 text-sm font-semibold text-text">
            {filterMode === 'ready' ? t.sap.tableTitleReady : t.sap.tableTitleIntegrated}
          </h2>
          {filterMode === 'ready' && (
            <Button
              type="primary"
              size="small"
              icon={<CloudSyncOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={handleBatchSync}
            >
              {t.sap.batchSyncBtn(selectedRowKeys.length)}
            </Button>
          )}
        </div>

        {displayedVouchers.length === 0 ? (
          <div className="py-10">
            <Empty
              description={filterMode === 'ready' ? t.sap.emptyReady : t.sap.emptyIntegrated}
            />
          </div>
        ) : (
          <div className="ledger-table">
            <Table<PaymentVoucher>
              rowKey="id"
              columns={columns}
              dataSource={displayedVouchers}
              pagination={false}
              scroll={{ x: 760 }}
              size="middle"
              rowSelection={
                filterMode === 'ready'
                  ? {
                      selectedRowKeys,
                      onChange: (keys) => setSelectedRowKeys(keys),
                    }
                  : undefined
              }
            />
          </div>
        )}
      </section>

      <ConfidentialityBanner showSimulationDisclaimer />

      {/* Compact Monospace Event Log Panel */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border bg-surface-muted/40 px-4 py-2.5">
          <h2 className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.05em] text-text-muted">
            {t.sap.timelineTitle}
          </h2>
          <span className="tabular-nums font-mono text-[11px] text-text-muted">
            {events.length} events
          </span>
        </div>

        {events.length === 0 ? (
          <p className="m-0 px-4 py-6 text-center text-xs text-text-muted">
            {t.sap.timelineEmpty}
          </p>
        ) : (
          <ul className="m-0 list-none divide-y divide-border p-0">
            {events.slice(0, 14).map((evt) => (
              <li
                key={evt.id}
                className="flex flex-col gap-1 px-4 py-2.5 text-xs sm:flex-row sm:items-center sm:gap-3"
              >
                <span className="tabular-nums shrink-0 font-mono text-[11px] text-text-muted">
                  {evt.timestamp}
                </span>
                <span className="tabular-nums shrink-0 font-mono text-xs font-semibold text-text">
                  {evt.entityCode}
                </span>
                <StatusPill
                  tone={evt.step === 'SAP_INTEGRATED' ? 'green' : 'blue'}
                  className="self-start sm:self-auto"
                >
                  <span className="font-mono text-[10px]">{evt.step}</span>
                </StatusPill>
                <span className="min-w-0 flex-1 truncate text-xs text-text-muted">
                  {evt.detail}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* SAP Posting Result Modal (transient success feedback) */}
      <Modal
        title={t.sap.resultModalTitle}
        open={lastSapSyncResults.length > 0}
        onOk={() => dispatch(clearLastSapSyncResults())}
        onCancel={() => dispatch(clearLastSapSyncResults())}
        cancelButtonProps={{ style: { display: 'none' } }}
        okText={t.controls.close}
        width={640}
        destroyOnHidden
      >
        <div className="space-y-3">
          <Alert type="success" showIcon message={t.sap.resultModalDesc} />
          <div className="ledger-table overflow-hidden rounded-[6px] border border-border">
            <Table<SapSyncResultItem>
              rowKey="sapDocumentId"
              columns={resultColumns}
              dataSource={lastSapSyncResults}
              pagination={false}
              size="small"
            />
          </div>
          <Typography.Text type="secondary" className="block text-xs">
            {t.disclaimers.omittedBranchesNote}
          </Typography.Text>
        </div>
      </Modal>

      <TransactionDetailDrawer
        open={inspectedLpt !== null}
        onClose={() => setInspectLptId(null)}
        lpt={inspectedLpt}
        voucher={inspectedVoucher}
      />
    </div>
  );
}
