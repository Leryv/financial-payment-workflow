import { Descriptions, Drawer, Space } from 'antd';
import { TRANSLATIONS, formatIdr } from '../../i18n/translations';
import { useAppSelector } from '../../store';
import type { LptDocument, PaymentVoucher } from '../../types/domain';
import { StatusPill } from '../common/StatusPill';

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
      title={<span className="text-sm font-semibold text-text">{t.drawer.title}</span>}
      placement="right"
      width={460}
      open={open}
      onClose={onClose}
      destroyOnHidden
    >
      {lpt && (
        <div className="space-y-5">
          <div className="border-l-2 border-emerald-600/70 py-0.5 pl-3 text-xs text-text-muted dark:border-emerald-400/70">
            {t.drawer.strictRuleNote}
          </div>

          <section className="space-y-2">
            <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {t.drawer.linkedLpt}
            </h3>
            <Descriptions bordered size="small" column={1}>
              <Descriptions.Item label={t.table.lptCode}>
                <span className="tabular-nums font-mono text-xs font-semibold">
                  {lpt.documentCode}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label={t.table.title}>{lpt.title}</Descriptions.Item>
              <Descriptions.Item label={t.table.payee}>{lpt.payeeLabel}</Descriptions.Item>
              <Descriptions.Item label={t.drawer.department}>
                {lpt.departmentLabel}
              </Descriptions.Item>
              <Descriptions.Item label={t.table.category}>{lpt.categoryLabel}</Descriptions.Item>
              <Descriptions.Item label={t.table.amount}>
                <span className="tabular-nums font-mono text-xs font-semibold">
                  {formatIdr(lpt.amount, locale)}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label={t.table.dueDate}>
                <span className="tabular-nums font-mono text-xs">{lpt.dueDate}</span>
              </Descriptions.Item>
              <Descriptions.Item label={t.table.lptStatus}>
                {lpt.approvalState === 'approved' ? (
                  <StatusPill tone="green">{t.cashier.approvedTag}</StatusPill>
                ) : (
                  <StatusPill tone="amber">{t.cashier.inApprovalTag}</StatusPill>
                )}
              </Descriptions.Item>
              {lpt.approvedBy && (
                <Descriptions.Item label={t.drawer.approvedBy}>
                  <span>{lpt.approvedBy}</span>{' '}
                  <span className="tabular-nums font-mono text-[11px] text-text-muted">
                    ({lpt.approvedAt})
                  </span>
                </Descriptions.Item>
              )}
              <Descriptions.Item label={t.drawer.referenceNote}>
                {lpt.referenceNote}
              </Descriptions.Item>
            </Descriptions>
          </section>

          <section className="space-y-2">
            <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {t.drawer.linkedVoucher}
            </h3>
            {voucher ? (
              <Descriptions bordered size="small" column={1}>
                <Descriptions.Item label={t.table.voucherCode}>
                  <span className="tabular-nums font-mono text-xs font-semibold text-accent">
                    {voucher.voucherCode}
                  </span>
                </Descriptions.Item>
                <Descriptions.Item label={t.table.paymentStatus}>
                  {voucher.paymentState === 'paid' ? (
                    <StatusPill tone="green">{t.cashier.paidTag}</StatusPill>
                  ) : (
                    <StatusPill tone="amber">{t.cashier.unpaidTag}</StatusPill>
                  )}
                </Descriptions.Item>
                <Descriptions.Item label={t.drawer.evidenceFiles}>
                  {voucher.evidenceFiles.length > 0 ? (
                    <Space size={[4, 4]} wrap>
                      {voucher.evidenceFiles.map((file) => (
                        <span
                          key={file}
                          className="rounded-[4px] border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] text-text"
                        >
                          {file}
                        </span>
                      ))}
                    </Space>
                  ) : (
                    <span className="text-xs text-text-muted">{t.drawer.noEvidence}</span>
                  )}
                </Descriptions.Item>
                {voucher.paidConfirmedBy && (
                  <Descriptions.Item label={t.drawer.paidConfirmedBy}>
                    <span>{voucher.paidConfirmedBy}</span>{' '}
                    <span className="tabular-nums font-mono text-[11px] text-text-muted">
                      ({voucher.paidAt})
                    </span>
                  </Descriptions.Item>
                )}
              </Descriptions>
            ) : (
              <div className="border-l-2 border-amber py-1 pl-3 text-xs text-text-muted">
                {t.drawer.noVoucherYet}
              </div>
            )}
          </section>

          <section className="space-y-2">
            <h3 className="m-0 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {t.drawer.sapRecord}
            </h3>
            <Descriptions bordered size="small" column={1}>
              <Descriptions.Item label={t.table.sapStatus}>
                {voucher?.sapState === 'integrated' ? (
                  <StatusPill tone="blue">{t.cashier.integratedTag}</StatusPill>
                ) : voucher?.paymentState === 'paid' ? (
                  <StatusPill tone="cyan">{t.cashier.readyForSapTag}</StatusPill>
                ) : (
                  <StatusPill tone="neutral">{t.table.notSynced}</StatusPill>
                )}
              </Descriptions.Item>
              <Descriptions.Item label={t.table.sapDocId}>
                {voucher?.sapDocumentId ? (
                  <span className="tabular-nums font-mono text-xs font-semibold text-accent">
                    {voucher.sapDocumentId}
                  </span>
                ) : (
                  <span className="text-xs text-text-muted">{t.table.none}</span>
                )}
              </Descriptions.Item>
              {voucher?.sapSyncedAt && (
                <Descriptions.Item label={t.drawer.syncedAt}>
                  <span className="tabular-nums font-mono text-xs">{voucher.sapSyncedAt}</span>
                </Descriptions.Item>
              )}
            </Descriptions>
          </section>

          <p className="m-0 border-l-2 border-border pl-3 text-[12px] text-text-muted">
            {t.disclaimers.omittedBranchesNote}
          </p>
        </div>
      )}
    </Drawer>
  );
}
