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
    <div
      role="note"
      className={`border-l-2 border-border py-0.5 pl-3 text-[12px] leading-relaxed text-text-muted ${className}`}
    >
      <p className="m-0">{t.disclaimers.omittedBranchesNote}</p>
      {showSimulationDisclaimer && (
        <p className="m-0 mt-0.5">{t.disclaimers.simulationDisclaimer}</p>
      )}
    </div>
  );
}
