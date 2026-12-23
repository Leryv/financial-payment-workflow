import {
  ApartmentOutlined,
  AuditOutlined,
  BookOutlined,
  CloudSyncOutlined,
  DashboardOutlined,
  MenuOutlined,
  MoonOutlined,
  ReloadOutlined,
  SunOutlined,
} from '@ant-design/icons';
import {
  Button,
  Drawer,
  Grid,
  Layout,
  Menu,
  Segmented,
  Space,
  Tag,
  Tooltip,
  Typography,
  message,
  type MenuProps,
} from 'antd';
import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TRANSLATIONS } from '../../i18n/translations';
import { profile } from '../../data/profile';
import { getVisibleChannels } from '../../lib/visibility';
import { resetAndClearMockData, useAppDispatch, useAppSelector } from '../../store';
import { setLocale, toggleTheme } from '../../store/uiSlice';
import type { Locale } from '../../types/domain';

const { Header, Sider, Content, Footer } = Layout;
const { useBreakpoint } = Grid;

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const screens = useBreakpoint();
  const isDesktop = screens.lg ?? true;

  const locale = useAppSelector((state) => state.ui.locale);
  const theme = useAppSelector((state) => state.ui.theme);
  const lpts = useAppSelector((state) => state.workflow.lpts);
  const vouchers = useAppSelector((state) => state.workflow.vouchers);

  const [collapsed, setCollapsed] = useState(false);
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

  const menuItems: MenuProps['items'] = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: t.nav.overview,
    },
    {
      key: '/cashier',
      icon: <AuditOutlined />,
      label: (
        <span className="flex items-center justify-between gap-2">
          <span>{t.nav.cashier}</span>
          {pendingLptsCount > 0 && !collapsed && (
            <Tag color="gold" className="m-0 text-[11px] leading-4">
              {pendingLptsCount}
            </Tag>
          )}
        </span>
      ),
    },
    {
      key: '/sap-posting',
      icon: <CloudSyncOutlined />,
      label: (
        <span className="flex items-center justify-between gap-2">
          <span>{t.nav.sapPosting}</span>
          {readySapCount > 0 && !collapsed && (
            <Tag color="blue" className="m-0 text-[11px] leading-4">
              {readySapCount}
            </Tag>
          )}
        </span>
      ),
    },
    {
      key: '/case-study',
      icon: <BookOutlined />,
      label: t.nav.caseStudy,
    },
  ];

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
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

      <Header
        className="corporate-topbar sticky top-0 z-40 flex h-auto min-h-[60px] flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-5"
        style={{ backgroundColor: 'var(--navy)' }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          {!isDesktop && (
            <Button
              type="text"
              icon={<MenuOutlined />}
              aria-label={t.nav.menu}
              onClick={() => setMobileMenuOpen(true)}
              style={{ color: '#F1F5F9' }}
            />
          )}

          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex min-w-0 items-center gap-2.5 rounded-md border-0 bg-transparent p-1 text-left transition hover:bg-white/10"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-semibold"
              style={{ backgroundColor: '#F59E0B', color: '#111827' }}
            >
              <ApartmentOutlined />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-semibold text-white">
                {t.brand.appName}
              </span>
              <span className="hidden truncate text-[11px] text-slate-200 sm:block">
                {t.brand.appSub}
              </span>
            </span>
          </button>

          <Tag
            className="m-0 hidden border-amber/60 bg-amber/15 font-medium sm:inline-flex"
            style={{ color: '#FACC15', borderColor: 'rgba(250, 204, 21, 0.45)' }}
          >
            {t.brand.simulationBadge}
          </Tag>
        </div>

        <Space size={8} wrap className="items-center">
          <div aria-label={t.controls.languageLabel}>
            <Segmented
              size="small"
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
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                borderColor: 'rgba(255, 255, 255, 0.25)',
                color: '#FFFFFF',
              }}
            />
          </Tooltip>

          <Button
            size="small"
            icon={<ReloadOutlined />}
            onClick={handleResetDemo}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              borderColor: 'rgba(255, 255, 255, 0.25)',
              color: '#FFFFFF',
            }}
          >
            <span className="hidden sm:inline">{t.controls.resetDemo}</span>
          </Button>
        </Space>
      </Header>

      <Layout className="bg-bg">
        {isDesktop ? (
          <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
            width={248}
            theme={theme === 'dark' ? 'dark' : 'light'}
            className="corporate-sider"
          >
            <div className="flex h-full flex-col justify-between py-3">
              <Menu
                mode="inline"
                selectedKeys={[activeKey]}
                items={menuItems}
                onClick={handleMenuClick}
                className="border-r-0 bg-transparent"
              />
              {!collapsed && (
                <div className="mx-3 mt-6 rounded-lg border border-border bg-surface-muted p-3">
                  <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                    {t.disclaimers.confidentialityBannerTitle}
                  </p>
                  <p className="mb-0 mt-1 text-xs leading-relaxed text-text-muted">
                    {t.disclaimers.omittedBranchesNote}
                  </p>
                </div>
              )}
            </div>
          </Sider>
        ) : (
          <Drawer
            title={t.brand.appName}
            placement="left"
            width={260}
            open={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
            styles={{ body: { padding: 8 } }}
          >
            <Tag
              color="gold"
              className="mx-2 mb-3 flex justify-center border-amber/60 font-medium"
            >
              {t.brand.simulationBadge}
            </Tag>
            <Menu
              mode="inline"
              selectedKeys={[activeKey]}
              items={menuItems}
              onClick={handleMenuClick}
              className="border-r-0"
            />
          </Drawer>
        )}

        <Layout className="min-w-0 bg-bg">
          <Content
            id="main-content"
            className="mx-auto w-full max-w-page flex-1 px-4 py-5 sm:px-6 sm:py-6"
          >
            {children}
          </Content>

          <Footer className="border-t border-border bg-surface px-4 py-5 sm:px-6">
            <div className="mx-auto flex max-w-page flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <Typography.Text strong className="text-sm text-text">
                  {profile.name}
                </Typography.Text>
                <p className="m-0 text-xs text-text-muted">
                  © {year} · {profile.education} · {t.footer.simulationNote}
                </p>
              </div>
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
      </Layout>
    </Layout>
  );
}
