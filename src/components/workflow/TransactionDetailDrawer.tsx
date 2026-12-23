import {
  CheckCircleOutlined,
  CloudSyncOutlined,
  FileTextOutlined,
  PaperClipOutlined,
} from '@ant-design/icons';
import { Alert, Descriptions, Divider, Drawer, Space, Tag, Typography } from 'antd';
import { TRANSLATIONS, formatIdr } from '../../i18n/translations';
import { useAppSelector } from '../../store';
import type { LptDocument, PaymentVoucher } from '../../types/domain';

interface TransactionDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  lpt: LptDocument | null;
  voucher: PaymentVoucher | null;
}

export function TransactionDetailDrawer({
  open,
  onClose,
  lpt,
  voucher,
}: TransactionDetailDrawerProps) {
  const locale = useAppSelector((state) => state.ui.locale);
  const t = TRANSLATIONS[locale];

  return (
    <Drawer
      title={t.drawer.title}
      placement="right"
      width={460}
      open={open}
      onClose={onClose}
      destroyOnHidden
    >
      {lpt && (
        <div className="space-y-4">
          <Alert
            type="success"
            showIcon
            icon={<CheckCircleOutlined />}
            message={t.drawer.strictRuleNote}
            className="text-xs"
          />

          <div>
            <Typography.Title level={5} className="!mb-2 flex items-center gap-2">
              <FileTextOutlined />
              {t.drawer.linkedLpt}
            </Typography.Title>
            <Descriptions bordered size="small" column={1}>
              <Descriptions.Item label={t.table.lptCode}>
                <span className="font-mono font-semibold">{lpt.documentCode}</span>
              </Descriptions.Item>
              <Descriptions.Item label={t.table.title}>{lpt.title}</Descriptions.Item>
              <Descriptions.Item label={t.table.payee}>{lpt.payeeLabel}</Descriptions.Item>
              <Descriptions.Item label={t.drawer.department}>
                {lpt.departmentLabel}
              </Descriptions.Item>
              <Descriptions.Item label={t.table.category}>{lpt.categoryLabel}</Descriptions.Item>
              <Descriptions.Item label={t.table.amount}>
                <span className="font-mono font-semibold">{formatIdr(lpt.amount, locale)}</span>
              </Descriptions.Item>
              <Descriptions.Item label={t.table.dueDate}>{lpt.dueDate}</Descriptions.Item>
              <Descriptions.Item label={t.table.lptStatus}>
                {lpt.approvalState === 'approved' ? (
                  <Tag color="green">{t.cashier.approvedTag}</Tag>
                ) : (
                  <Tag color="gold">{t.cashier.inApprovalTag}</Tag>
                )}
              </Descriptions.Item>
              {lpt.approvedBy && (
                <Descriptions.Item label={t.drawer.approvedBy}>
                  {lpt.approvedBy} ({lpt.approvedAt})
                </Descriptions.Item>
              )}
              <Descriptions.Item label={t.drawer.referenceNote}>
                {lpt.referenceNote}
              </Descriptions.Item>
            </Descriptions>
          </div>

          <Divider className="!my-3" />

          <div>
            <Typography.Title level={5} className="!mb-2 flex items-center gap-2">
              <PaperClipOutlined />
              {t.drawer.linkedVoucher}
            </Typography.Title>
            {voucher ? (
              <Descriptions bordered size="small" column={1}>
                <Descriptions.Item label={t.table.voucherCode}>
                  <span className="font-mono font-semibold">{voucher.voucherCode}</span>
                </Descriptions.Item>
                <Descriptions.Item label={t.table.paymentStatus}>
                  {voucher.paymentState === 'paid' ? (
                    <Tag color="green">{t.cashier.paidTag}</Tag>
                  ) : (
                    <Tag color="orange">{t.cashier.unpaidTag}</Tag>
                  )}
                </Descriptions.Item>
                <Descriptions.Item label={t.drawer.evidenceFiles}>
                  {voucher.evidenceFiles.length > 0 ? (
                    <Space size={[4, 4]} wrap>
                      {voucher.evidenceFiles.map((file) => (
                        <Tag key={file} className="font-mono text-xs">
                          {file}
                        </Tag>
                      ))}
                    </Space>
                  ) : (
                    <span className="text-xs text-text-muted">{t.drawer.noEvidence}</span>
                  )}
                </Descriptions.Item>
                {voucher.paidConfirmedBy && (
                  <Descriptions.Item label={t.drawer.paidConfirmedBy}>
                    {voucher.paidConfirmedBy} ({voucher.paidAt})
                  </Descriptions.Item>
                )}
              </Descriptions>
            ) : (
              <Alert type="warning" showIcon message={t.drawer.noVoucherYet} />
            )}
          </div>

          <Divider className="!my-3" />

          <div>
            <Typography.Title level={5} className="!mb-2 flex items-center gap-2">
              <CloudSyncOutlined />
              {t.drawer.sapRecord}
            </Typography.Title>
            <Descriptions bordered size="small" column={1}>
              <Descriptions.Item label={t.table.sapStatus}>
                {voucher?.sapState === 'integrated' ? (
                  <Tag color="blue">{t.cashier.integratedTag}</Tag>
                ) : voucher?.paymentState === 'paid' ? (
                  <Tag color="cyan">{t.cashier.readyForSapTag}</Tag>
                ) : (
                  <Tag>{t.table.notSynced}</Tag>
                )}
              </Descriptions.Item>
              <Descriptions.Item label={t.table.sapDocId}>
                {voucher?.sapDocumentId ? (
                  <span className="font-mono font-semibold text-accent">
                    {voucher.sapDocumentId}
                  </span>
                ) : (
                  <span className="text-xs text-text-muted">{t.table.none}</span>
                )}
              </Descriptions.Item>
              {voucher?.sapSyncedAt && (
                <Descriptions.Item label={t.drawer.syncedAt}>
                  {voucher.sapSyncedAt}
                </Descriptions.Item>
              )}
            </Descriptions>
          </div>

          <p className="m-0 pt-2 text-xs text-text-muted">
            {t.disclaimers.omittedBranchesNote}
          </p>
        </div>
      )}
    </Drawer>
  );
}
