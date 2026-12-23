import {
  CheckCircleOutlined,
  CloudSyncOutlined,
  EyeOutlined,
  HistoryOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
  Col,
  Empty,
  Modal,
  Row,
  Space,
  Statistic,
  Table,
  Tag,
  Timeline,
  Typography,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Key } from 'react';
import { useEffect, useMemo, useState } from 'react';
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
      render: (_, v) => (
        <div>
          <div className="font-mono text-xs font-semibold text-accent">{v.voucherCode}</div>
          <div className="font-mono text-[11px] text-text-muted">← {v.lptCode}</div>
        </div>
      ),
    },
    {
      title: t.table.title,
      key: 'title',
      render: (_, v) => (
        <div>
          <div className="font-medium text-text">{v.title}</div>
          <div className="text-xs text-text-muted">{v.payeeLabel}</div>
        </div>
      ),
    },
    {
      title: t.table.amount,
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (amount: number) => (
        <span className="font-mono text-xs font-semibold">{formatIdr(amount, locale)}</span>
      ),
    },
    {
      title: t.table.sapDocId,
      key: 'sapDocId',
      render: (_, v) =>
        v.sapDocumentId ? (
          <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {v.sapDocumentId}
          </span>
        ) : (
          <span className="text-xs text-text-muted">{t.table.notSynced}</span>
        ),
    },
    {
      title: t.table.sapStatus,
      key: 'sapState',
      render: (_, v) =>
        v.sapState === 'integrated' ? (
          <Tag color="blue" icon={<CheckCircleOutlined />}>
            {t.sap.alreadySyncedTag}
          </Tag>
        ) : (
          <Tag color="cyan">{t.sap.readyCardTitle}</Tag>
        ),
    },
    {
      title: t.table.actions,
      key: 'actions',
      align: 'right',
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
        <span className="font-mono text-xs font-semibold text-accent">{id}</span>
      ),
    },
    {
      title: t.sap.resultVoucherCol,
      dataIndex: 'voucherCode',
      key: 'voucherCode',
      render: (code: string) => <span className="font-mono text-xs">{code}</span>,
    },
    {
      title: t.sap.resultLptCol,
      dataIndex: 'lptCode',
      key: 'lptCode',
      render: (code: string) => <span className="font-mono text-xs">{code}</span>,
    },
    {
      title: t.sap.resultTimestampCol,
      dataIndex: 'syncedAt',
      key: 'syncedAt',
      render: (ts: string) => <span className="text-xs text-text-muted">{ts}</span>,
    },
  ];

  return (
    <div className="space-y-5">
      {contextHolder}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="m-0 text-2xl font-semibold tracking-tight text-text">{t.sap.title}</h1>
          <p className="mb-0 mt-1 max-w-3xl text-sm text-text-muted">{t.sap.subtitle}</p>
        </div>
        <Tag color="gold" className="m-0 self-start px-3 py-1 font-semibold">
          {t.brand.simulationBadge}
        </Tag>
      </div>

      {/* Two Clickable Summary Filter Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <button
            type="button"
            aria-pressed={filterMode === 'ready'}
            onClick={() => {
              setFilterMode('ready');
              setSelectedRowKeys([]);
            }}
            className="kpi-card w-full rounded-xl border-2 bg-surface p-5 text-left"
            style={{
              borderColor: filterMode === 'ready' ? 'var(--accent)' : 'var(--border)',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <Statistic
                title={t.sap.readyCardTitle}
                value={readyVouchers.length}
                prefix={<CloudSyncOutlined className="text-accent" />}
              />
              {filterMode === 'ready' && (
                <Tag color="blue" className="m-0">
                  {t.sap.filterActiveHint}
                </Tag>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
              <span>{t.sap.readyCardDesc}</span>
              <span className="font-mono font-semibold text-text">
                {formatIdr(readyTotalAmount, locale)}
              </span>
            </div>
          </button>
        </Col>
        <Col xs={24} md={12}>
          <button
            type="button"
            aria-pressed={filterMode === 'integrated'}
            onClick={() => {
              setFilterMode('integrated');
              setSelectedRowKeys([]);
            }}
            className="kpi-card w-full rounded-xl border-2 bg-surface p-5 text-left"
            style={{
              borderColor: filterMode === 'integrated' ? 'var(--accent)' : 'var(--border)',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <Statistic
                title={t.sap.integratedCardTitle}
                value={integratedVouchers.length}
                prefix={<CheckCircleOutlined className="text-emerald-600 dark:text-emerald-400" />}
              />
              {filterMode === 'integrated' && (
                <Tag color="blue" className="m-0">
                  {t.sap.filterActiveHint}
                </Tag>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
              <span>{t.sap.integratedCardDesc}</span>
              <span className="font-mono font-semibold text-text">
                {formatIdr(integratedTotalAmount, locale)}
              </span>
            </div>
          </button>
        </Col>
      </Row>

      {/* Main Posting Table */}
      <Card
        title={filterMode === 'ready' ? t.sap.tableTitleReady : t.sap.tableTitleIntegrated}
        extra={
          filterMode === 'ready' && (
            <Button
              type="primary"
              icon={<CloudSyncOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={handleBatchSync}
            >
              {t.sap.batchSyncBtn(selectedRowKeys.length)}
            </Button>
          )
        }
        className="border-border bg-surface"
      >
        {displayedVouchers.length === 0 ? (
          <Empty
            description={filterMode === 'ready' ? t.sap.emptyReady : t.sap.emptyIntegrated}
          />
        ) : (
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
        )}
      </Card>

      <ConfidentialityBanner showSimulationDisclaimer />

      {/* Audit Timeline */}
      <Card
        title={
          <span className="flex items-center gap-2 text-base font-semibold">
            <HistoryOutlined />
            {t.sap.timelineTitle}
          </span>
        }
        className="border-border bg-surface"
      >
        {events.length === 0 ? (
          <Empty description={t.sap.timelineEmpty} image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <Timeline
            items={events.slice(0, 12).map((evt) => ({
              color: evt.step === 'SAP_INTEGRATED' ? 'green' : 'blue',
              children: (
                <div className="space-y-0.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-text">{evt.entityCode}</span>
                    <Tag className="m-0 text-[10px]">{evt.step}</Tag>
                    <span className="text-text-muted">{evt.timestamp}</span>
                  </div>
                  <p className="m-0 text-text-muted">{evt.detail}</p>
                </div>
              ),
            }))}
          />
        )}
      </Card>

      {/* SAP Posting Result Modal */}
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
          <Table<SapSyncResultItem>
            rowKey="sapDocumentId"
            columns={resultColumns}
            dataSource={lastSapSyncResults}
            pagination={false}
            size="small"
          />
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
