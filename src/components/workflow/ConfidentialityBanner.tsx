import { SafetyCertificateOutlined } from '@ant-design/icons';
import { Alert } from 'antd';
import { TRANSLATIONS } from '../../i18n/translations';
import { useAppSelector } from '../../store';

interface ConfidentialityBannerProps {
  showSimulationDisclaimer?: boolean;
  className?: string;
}

export function ConfidentialityBanner({
  showSimulationDisclaimer = false,
  className = '',
}: ConfidentialityBannerProps) {
  const locale = useAppSelector((state) => state.ui.locale);
  const t = TRANSLATIONS[locale];

  return (
    <Alert
      type="info"
      showIcon
      icon={<SafetyCertificateOutlined />}
      className={className}
      message={
        <span className="text-sm font-medium">{t.disclaimers.omittedBranchesNote}</span>
      }
      description={
        showSimulationDisclaimer ? (
          <span className="text-xs text-text-muted">
            {t.disclaimers.simulationDisclaimer}
          </span>
        ) : undefined
      }
    />
  );
}
