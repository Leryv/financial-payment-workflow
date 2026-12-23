import { MenuOutlined, MoonOutlined, ReloadOutlined, SunOutlined } from '@ant-design/icons';
import { Button, Drawer, Layout, Segmented, Tooltip, message } from 'antd';
import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../../data/profile';
import { TRANSLATIONS } from '../../i18n/translations';
import { getVisibleChannels } from '../../lib/visibility';
import { resetAndClearMockData, useAppDispatch, useAppSelector } from '../../store';
import { setLocale, toggleTheme } from '../../store/uiSlice';
import type { Locale } from '../../types/domain';
import { LedgerMark } from '../common/LedgerMark';

const { Content, Footer } = Layout;

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const locale = useAppSelector((state) => state.ui.locale);
  const theme = useAppSelector((state) => state.ui.theme);
  const lpts = useAppSelector((state) => state.workflow.lpts);
  const vouchers = useAppSelector((state) => state.workflow.vouchers);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const t = TRANSLATIONS[locale];
  const visibleChannels = getVisibleChannels(profile);
  const pendingLptsCount = lpts.filter((doc) => doc.approvalState === 'in_approval').length;
  const readySapCount = vouchers.filter(
    (v) => v.paymentState === 'paid' && v.sapState === 'not_integrated',
  ).length;

  const activeKey = (() => {
    if (location.pathname.startsWith('/cashier')) return '/cashier';
    if (location.pathname.startsWith('/sap-posting')) return '/sap-posting';
    if (location.pathname.startsWith('/case-study')) return '/case-study';
    return '/';
  })();

  const navItems: Array<{ key: string; label: string; count?: number; countTone?: 'amber' | 'blue' }> = [
    { key: '/', label: t.nav.overview },
    {
      key: '/cashier',
      label: t.nav.cashier,
      count: pendingLptsCount > 0 ? pendingLptsCount : undefined,
      countTone: 'amber',
    },
    {
      key: '/sap-posting',
      label: t.nav.sapPosting,
      count: readySapCount > 0 ? readySapCount : undefined,
      countTone: 'blue',
    },
    { key: '/case-study', label: t.nav.caseStudy },
  ];

  const handleNavigate = (key: string) => {
    navigate(key);
    setMobileMenuOpen(false);
  };

  const handleLocaleChange = (value: string | number) => {
    const nextLocale: Locale = value === 'id' ? 'id' : 'en';
    dispatch(setLocale(nextLocale));
  };

  const handleResetDemo = () => {
    resetAndClearMockData(dispatch);
    void messageApi.success(t.controls.resetDone);
  };

  const year = new Date().getFullYear();

  return (
    <Layout className="min-h-screen bg-bg">
      {contextHolder}
      <a href="#main-content" className="skip-link">
        {t.brand.skipToContent}
      </a>

      {/* Two-Tier Corporate Top Navigation */}
      <header className="sticky top-0 z-40">
        {/* Tier 1: 48px Navy Control Bar with 2px amber top accent */}
        <div className="ledger-tier1">
          <div className="mx-auto flex h-12 max-w-page items-center justify-between gap-2 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <Button
                type="text"
                size="small"
                icon={<MenuOutlined />}
                aria-label={t.nav.menu}
                onClick={() => setMobileMenuOpen(true)}
                className="md:!hidden"
                style={{ color: '#F1F5F9' }}
              />

              <button
                type="button"
                onClick={() => handleNavigate('/')}
                className="flex min-w-0 items-center gap-2.5 rounded-[4px] border-0 bg-transparent px-1 py-1 text-left transition-colors hover:bg-white/10"
              >
                <LedgerMark className="h-5 w-5 shrink-0" />
                <span className="flex min-w-0 items-baseline gap-2">
                  <span className="truncate text-[13px] font-semibold tracking-tight text-white">
                    {t.brand.appName}
                  </span>
                  <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                    /
                  </span>
                  <span className="hidden truncate font-mono text-[11px] text-slate-200/85 lg:inline">
                    {t.brand.appSub}
                  </span>
                </span>
              </button>

              <span
                className="hidden items-center gap-1.5 rounded-[4px] border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide sm:inline-flex"
                style={{
                  color: '#FCD34D',
                  borderColor: 'rgba(245, 158, 11, 0.45)',
                  backgroundColor: 'rgba(245, 158, 11, 0.12)',
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: '#F59E0B' }}
                  aria-hidden="true"
                />
                {t.brand.simulationBadge}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div aria-label={t.controls.languageLabel}>
                <Segmented
                  size="small"
                  className="topbar-segmented"
                  value={locale}
                  onChange={handleLocaleChange}
                  options={[
                    { label: 'EN', value: 'en' },
                    { label: 'ID', value: 'id' },
                  ]}
                />
              </div>

              <Tooltip
                title={theme === 'dark' ? t.controls.toggleThemeLight : t.controls.toggleThemeDark}
              >
                <Button
                  size="small"
                  type="default"
                  icon={theme === 'dark' ? <SunOutlined /> : <MoonOutlined />}
                  aria-label={
                    theme === 'dark' ? t.controls.toggleThemeLight : t.controls.toggleThemeDark
                  }
                  onClick={() => dispatch(toggleTheme())}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    borderColor: 'rgba(255, 255, 255, 0.22)',
                    color: '#FFFFFF',
                  }}
                />
              </Tooltip>

              <Button
                size="small"
                icon={<ReloadOutlined />}
                onClick={handleResetDemo}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderColor: 'rgba(255, 255, 255, 0.22)',
                  color: '#FFFFFF',
                  fontSize: '12px',
                }}
              >
                <span className="hidden sm:inline">{t.controls.resetDemo}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Tier 2: 42px Horizontal Tab Navigation Bar */}
        <nav aria-label={t.nav.menu} className="ledger-tier2 hidden md:block">
          <div className="mx-auto flex h-[42px] max-w-page items-stretch gap-1 px-4 sm:px-6">
            {navItems.map((item) => {
              const isActive = activeKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavigate(item.key)}
                  className={`relative flex items-center gap-2 border-0 bg-transparent px-3 text-[13px] transition-colors ${
                    isActive
                      ? 'font-semibold text-navy dark:text-accent'
                      : 'font-medium text-text-muted hover:text-text'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span
                      className={`tabular-nums inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[4px] border px-1 font-mono text-[10px] font-semibold leading-none ${
                        item.countTone === 'amber'
                          ? 'border-[#fcd34d] bg-[#fffbeb] text-[#92400e] dark:border-[#6b4410] dark:bg-[#2a1c0a] dark:text-[#fcd34d]'
                          : 'border-[#bfdbfe] bg-[#eff6ff] text-[#1e40af] dark:border-[#1e3a6e] dark:bg-[#112240] dark:text-[#93c5fd]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#183F6F] dark:bg-[#60A5FA]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer (< md) */}
      <Drawer
        title={
          <span className="text-sm font-semibold text-text">{t.brand.appName}</span>
        }
        placement="left"
        width={272}
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        styles={{ body: { padding: '12px' } }}
      >
        <div className="mb-3 border-l-2 border-amber pl-2.5 text-[11px] font-medium text-text-muted">
          {t.brand.simulationBadge}
        </div>
        <div className="flex flex-col divide-y divide-border rounded-[6px] border border-border">
          {navItems.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavigate(item.key)}
                className={`flex items-center justify-between border-0 px-3 py-2.5 text-left text-[13px] transition-colors ${
                  isActive
                    ? 'bg-surface-muted font-semibold text-navy dark:text-accent'
                    : 'bg-surface font-medium text-text hover:bg-surface-muted/60'
                }`}
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className="tabular-nums rounded-[4px] border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold text-text-muted">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mb-0 mt-4 border-l-2 border-border pl-2.5 text-[11px] leading-relaxed text-text-muted">
          {t.disclaimers.omittedBranchesNote}
        </p>
      </Drawer>

      <Content
        id="main-content"
        className="mx-auto w-full max-w-page flex-1 px-4 py-6 sm:px-6 sm:py-7"
      >
        {children}
      </Content>

      <Footer className="border-t border-border bg-surface px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-page flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 text-xs text-text-muted">
            <span className="font-semibold text-text">{profile.name}</span>
            <span className="mx-1.5 text-border">·</span>
            <span className="tabular-nums">© {year}</span>
            <span className="mx-1.5 text-border">·</span>
            <span>{profile.education}</span>
            <span className="mx-1.5 text-border">·</span>
            <span>{t.footer.simulationNote}</span>
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {visibleChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noreferrer noopener' : undefined}
                className="font-medium text-accent hover:underline"
              >
                {channel.label}
              </a>
            ))}
          </div>
        </div>
      </Footer>
    </Layout>
  );
}
