import {
  CheckCircleOutlined,
  EyeOutlined,
  PaperClipOutlined,
  PlusOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
  Col,
  Empty,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Segmented,
  Select,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConfidentialityBanner } from '../components/workflow/ConfidentialityBanner';
import { TransactionDetailDrawer } from '../components/workflow/TransactionDetailDrawer';
import { TRANSLATIONS, formatIdr } from '../i18n/translations';
import { useAppDispatch, useAppSelector } from '../store';
import {
  approveLpt,
  attachPaymentEvidence,
  clearActionNotice,
  clearValidationError,
  createLpt,
  markVoucherPaid,
  setCashierFilter,
  type CashierFilter,
} from '../store/workflowSlice';
import type { LptDocument, PaymentVoucher } from '../types/domain';

interface CreateLptFormValues {
  title: string;
  payeeLabel: string;
  categoryLabel: string;
  departmentLabel: string;
  amount: number;
  dueDate: string;
  referenceNote?: string;
}

const PRESET_EVIDENCE_FILES = ['receipt-001.pdf', 'transfer-proof.png', 'bank-slip.jpg'];

const CATEGORY_OPTIONS = [
  'Facility Maintenance',
  'IT Support',
  'Fleet Operations',
  'General Affairs',
  'Logistics Services',
];

function nowTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours(),
  )}:${pad(now.getMinutes())}`;
}

export function CashierPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const locale = useAppSelector((state) => state.ui.locale);
  const { lpts, vouchers, cashierFilter, validationError, actionNotice } = useAppSelector(
    (state) => state.workflow,
  );
  const t = TRANSLATIONS[locale];
  const [messageApi, contextHolder] = message.useMessage();
  const [createForm] = Form.useForm<CreateLptFormValues>();

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [evidenceVoucherId, setEvidenceVoucherId] = useState<string | null>(null);
  const [evidenceInput, setEvidenceInput] = useState('receipt-001.pdf');
  const [inspectLptId, setInspectLptId] = useState<string | null>(null);

  useEffect(() => {
    if (actionNotice) {
      void messageApi.success(actionNotice);
      dispatch(clearActionNotice());
    }
  }, [actionNotice, dispatch, messageApi]);

  const approvedCount = useMemo(
    () => lpts.filter((doc) => doc.approvalState === 'approved').length,
    [lpts],
  );

  const filteredVouchers = useMemo(() => {
    if (cashierFilter === 'ALL') return vouchers;
    return vouchers.filter((v) => v.paymentState === cashierFilter);
  }, [vouchers, cashierFilter]);

  const evidenceTargetVoucher = useMemo(
    () => vouchers.find((v) => v.id === evidenceVoucherId) ?? null,
    [vouchers, evidenceVoucherId],
  );

  const inspectedLpt = useMemo(
    () => lpts.find((doc) => doc.id === inspectLptId) ?? null,
    [lpts, inspectLptId],
  );
  const inspectedVoucher = useMemo(
    () => (inspectedLpt ? (vouchers.find((v) => v.lptId === inspectedLpt.id) ?? null) : null),
    [vouchers, inspectedLpt],
  );

  const handleCreateLpt = async () => {
    const values = await createForm.validateFields();
    dispatch(
      createLpt({
        title: values.title,
        payeeLabel: values.payeeLabel,
        categoryLabel: values.categoryLabel,
        departmentLabel: values.departmentLabel,
        amount: values.amount,
        dueDate: values.dueDate,
        referenceNote: values.referenceNote,
        timestamp: nowTimestamp(),
      }),
    );
    createForm.resetFields();
    setCreateModalOpen(false);
  };

  const handleApprove = (lptId: string) => {
    dispatch(
      approveLpt({
        lptId,
        approvedBy: 'approver.demo',
        timestamp: nowTimestamp(),
      }),
    );
  };

  const handleAttachEvidence = () => {
    if (!evidenceVoucherId) return;
    dispatch(
      attachPaymentEvidence({
        voucherId: evidenceVoucherId,
        fileName: evidenceInput,
        actor: 'cashier.manager',
        timestamp: nowTimestamp(),
      }),
    );
    if (evidenceInput.trim()) {
      setEvidenceVoucherId(null);
    }
  };

  const handleMarkPaid = (voucherId: string) => {
    dispatch(
      markVoucherPaid({
        voucherId,
        confirmedBy: 'cashier.manager',
        timestamp: nowTimestamp(),
      }),
    );
  };

  const lptColumns: ColumnsType<LptDocument> = [
    {
      title: t.table.lptCode,
      dataIndex: 'documentCode',
      key: 'documentCode',
      render: (code: string) => <span className="font-mono text-xs font-semibold">{code}</span>,
    },
    {
      title: t.table.title,
      key: 'title',
      render: (_, doc) => (
        <div>
          <div className="font-medium text-text">{doc.title}</div>
          <div className="text-xs text-text-muted">
            {doc.payeeLabel} · {doc.categoryLabel}
          </div>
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
      title: t.table.lptStatus,
      dataIndex: 'approvalState',
      key: 'approvalState',
      render: (state: LptDocument['approvalState']) =>
        state === 'approved' ? (
          <Tag color="green">{t.cashier.approvedTag}</Tag>
        ) : (
          <Tag color="gold">{t.cashier.inApprovalTag}</Tag>
        ),
    },
    {
      title: t.table.voucherCode,
      key: 'voucherCode',
      render: (_, doc) => {
        const linked = vouchers.find((v) => v.lptId === doc.id);
        return linked ? (
          <span className="font-mono text-xs font-semibold text-accent">{linked.voucherCode}</span>
        ) : (
          <span className="text-xs text-text-muted">{t.table.notGenerated}</span>
        );
      },
    },
    {
      title: t.table.actions,
      key: 'actions',
      align: 'right',
      render: (_, doc) => (
        <Space size={6}>
          <Tooltip title={doc.approvalState === 'approved' ? t.cashier.ruleCallout : undefined}>
            <Button
              size="small"
              type={doc.approvalState === 'approved' ? 'default' : 'primary'}
              icon={<CheckCircleOutlined />}
              disabled={doc.approvalState === 'approved'}
              aria-label={`${t.cashier.approveBtn} ${doc.documentCode}`}
              onClick={() => handleApprove(doc.id)}
            >
              {doc.approvalState === 'approved' ? t.cashier.approvedTag : t.cashier.approveBtn}
            </Button>
          </Tooltip>
          <Button
            size="small"
            icon={<EyeOutlined />}
            aria-label={`${t.controls.inspect} ${doc.documentCode}`}
            onClick={() => setInspectLptId(doc.id)}
          />
        </Space>
      ),
    },
  ];

  const voucherColumns: ColumnsType<PaymentVoucher> = [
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
      title: t.table.evidence,
      key: 'evidence',
      render: (_, v) =>
        v.evidenceFiles.length > 0 ? (
          <Space size={[4, 4]} wrap>
            {v.evidenceFiles.map((file) => (
              <Tag key={file} className="m-0 font-mono text-[11px]">
                {file}
              </Tag>
            ))}
          </Space>
        ) : (
          <span className="text-xs text-text-muted">{t.cashier.evidenceHint}</span>
        ),
    },
    {
      title: t.table.paymentStatus,
      key: 'paymentState',
      render: (_, v) =>
        v.sapState === 'integrated' ? (
          <Tag color="blue">{t.cashier.integratedTag}</Tag>
        ) : v.paymentState === 'paid' ? (
          <Tag color="cyan">{t.cashier.readyForSapTag}</Tag>
        ) : (
          <Tag color="orange">{t.cashier.unpaidTag}</Tag>
        ),
    },
    {
      title: t.table.actions,
      key: 'actions',
      align: 'right',
      render: (_, v) => (
        <Space size={6} wrap className="justify-end">
          {v.paymentState === 'unpaid' && (
            <>
              <Button
                size="small"
                icon={<PaperClipOutlined />}
                aria-label={`${t.cashier.attachEvidenceBtn} ${v.voucherCode}`}
                onClick={() => {
                  setEvidenceInput(`receipt-${v.id.toLowerCase()}.pdf`);
                  setEvidenceVoucherId(v.id);
                }}
              >
                {t.cashier.attachEvidenceBtn}
              </Button>
              <Button
                size="small"
                type="primary"
                aria-label={`${t.cashier.markPaidBtn} ${v.voucherCode}`}
                onClick={() => handleMarkPaid(v.id)}
              >
                {t.cashier.markPaidBtn}
              </Button>
            </>
          )}
          {v.paymentState === 'paid' && v.sapState === 'not_integrated' && (
            <Button size="small" type="link" onClick={() => navigate('/sap-posting')}>
              {t.nav.sapPosting} →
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

  return (
    <div className="space-y-5">
      {contextHolder}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="m-0 text-2xl font-semibold tracking-tight text-text">
            {t.cashier.title}
          </h1>
          <p className="mb-0 mt-1 max-w-3xl text-sm text-text-muted">{t.cashier.subtitle}</p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setCreateModalOpen(true)}
        >
          {t.cashier.newLptBtn}
        </Button>
      </div>

      {/* Strict 1:1 Invariant Banner */}
      <Alert
        type="success"
        showIcon
        icon={<SafetyCertificateOutlined />}
        message={
          <span className="font-mono text-xs font-semibold">
            {t.overview.invariantBadge(approvedCount, vouchers.length)}
          </span>
        }
        description={<span className="text-xs">{t.cashier.ruleCallout}</span>}
      />

      {validationError && (
        <Alert
          type="warning"
          showIcon
          closable
          onClose={() => dispatch(clearValidationError())}
          message={validationError}
        />
      )}

      {/* Section 1: LPT Approval Queue */}
      <Card
        title={t.cashier.lptSectionTitle}
        className="border-border bg-surface"
      >
        <p className="mb-3 mt-0 text-xs text-text-muted">{t.cashier.lptSectionDesc}</p>
        <Table<LptDocument>
          rowKey="id"
          columns={lptColumns}
          dataSource={lpts}
          pagination={false}
          scroll={{ x: 760 }}
          size="middle"
        />
      </Card>

      {/* Section 2: Cashier Manager Queue */}
      <Card
        title={t.cashier.voucherSectionTitle}
        extra={
          <Segmented
            size="small"
            value={cashierFilter}
            onChange={(value) => dispatch(setCashierFilter(value as CashierFilter))}
            options={[
              { label: t.cashier.filterAll, value: 'ALL' },
              { label: t.cashier.filterUnpaid, value: 'unpaid' },
              { label: t.cashier.filterPaid, value: 'paid' },
            ]}
          />
        }
        className="border-border bg-surface"
      >
        <p className="mb-3 mt-0 text-xs text-text-muted">{t.cashier.voucherSectionDesc}</p>
        {filteredVouchers.length === 0 ? (
          <Empty description={t.cashier.awaitingVoucherEmpty} />
        ) : (
          <Table<PaymentVoucher>
            rowKey="id"
            columns={voucherColumns}
            dataSource={filteredVouchers}
            pagination={false}
            scroll={{ x: 820 }}
            size="middle"
          />
        )}
      </Card>

      <ConfidentialityBanner />

      {/* Create Mock LPT Modal */}
      <Modal
        title={t.cashier.createModalTitle}
        open={createModalOpen}
        onCancel={() => setCreateModalOpen(false)}
        onOk={() => void handleCreateLpt()}
        okText={t.controls.submit}
        cancelText={t.controls.cancel}
        destroyOnHidden
      >
        <Form<CreateLptFormValues>
          form={createForm}
          layout="vertical"
          initialValues={{
            categoryLabel: 'Facility Maintenance',
            departmentLabel: 'Operations Unit',
            amount: 5500000,
            dueDate: '2026-12-30',
          }}
        >
          <Form.Item
            name="title"
            label={t.cashier.formTitle}
            rules={[{ required: true, message: t.cashier.formRequiredMsg }]}
          >
            <Input placeholder={t.cashier.formTitlePlaceholder} />
          </Form.Item>
          <Row gutter={12}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="payeeLabel"
                label={t.cashier.formPayee}
                rules={[{ required: true, message: t.cashier.formRequiredMsg }]}
              >
                <Input placeholder={t.cashier.formPayeePlaceholder} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="categoryLabel"
                label={t.cashier.formCategory}
                rules={[{ required: true, message: t.cashier.formRequiredMsg }]}
              >
                <Select
                  options={CATEGORY_OPTIONS.map((category) => ({
                    label: category,
                    value: category,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="amount"
                label={t.cashier.formAmount}
                rules={[
                  { required: true, message: t.cashier.formRequiredMsg },
                  { type: 'number', min: 1, message: t.cashier.formAmountMsg },
                ]}
              >
                <InputNumber className="w-full" min={1} step={250000} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="dueDate"
                label={t.cashier.formDueDate}
                rules={[{ required: true, message: t.cashier.formRequiredMsg }]}
              >
                <Input type="date" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="departmentLabel" label={t.cashier.formDepartment}>
            <Input />
          </Form.Item>
          <Form.Item name="referenceNote" label={t.cashier.formNote}>
            <Input.TextArea rows={2} placeholder={t.cashier.formNotePlaceholder} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Attach Mock Evidence Modal */}
      <Modal
        title={t.cashier.evidenceModalTitle}
        open={evidenceVoucherId !== null}
        onCancel={() => setEvidenceVoucherId(null)}
        onOk={handleAttachEvidence}
        okText={t.controls.save}
        cancelText={t.controls.cancel}
        destroyOnHidden
      >
        <div className="space-y-3">
          {evidenceTargetVoucher && (
            <Typography.Text type="secondary" className="block text-xs">
              {evidenceTargetVoucher.voucherCode} — {evidenceTargetVoucher.title}
            </Typography.Text>
          )}
          <div>
            <label
              htmlFor="evidence-filename-input"
              className="mb-1 block text-xs font-medium text-text"
            >
              {t.cashier.evidenceInputLabel}
            </label>
            <Input
              id="evidence-filename-input"
              value={evidenceInput}
              onChange={(event) => setEvidenceInput(event.target.value)}
              placeholder={t.cashier.evidenceInputPlaceholder}
            />
          </div>
          <div className="space-y-1">
            <span className="block text-xs text-text-muted">{t.cashier.evidenceQuickLabel}</span>
            <Space size={[6, 6]} wrap>
              {PRESET_EVIDENCE_FILES.map((fileName) => (
                <Button
                  key={fileName}
                  size="small"
                  onClick={() => setEvidenceInput(fileName)}
                >
                  {fileName}
                </Button>
              ))}
            </Space>
          </div>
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
