import { ConfigProvider, theme as antdTheme } from 'antd';
import enUS from 'antd/locale/en_US';
import idID from 'antd/locale/id_ID';
import { useEffect, useMemo } from 'react';
import { BrowserRouter, MemoryRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { CashierPage } from './pages/CashierPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { OverviewPage } from './pages/OverviewPage';
import { SapPostingPage } from './pages/SapPostingPage';
import { useAppSelector } from './store';

export interface AppProps {
  initialEntries?: string[];
}

export function App({ initialEntries }: AppProps) {
  const locale = useAppSelector((state) => state.ui.locale);
  const themeMode = useAppSelector((state) => state.ui.theme);
  const isDark = themeMode === 'dark';

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const themeConfig = useMemo(
    () => ({
      algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      token: isDark
        ? {
            colorPrimary: '#60A5FA',
            colorLink: '#60A5FA',
            colorBgLayout: '#080F1C',
            colorBgContainer: '#111C2E',
            colorBgElevated: '#1A2942',
            colorBorder: '#243856',
            colorBorderSecondary: '#1E2F49',
            colorText: '#F1F5F9',
            colorTextSecondary: '#94A3B8',
            borderRadius: 6,
            boxShadow: 'none',
            boxShadowSecondary: 'none',
            fontFamily:
              "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif",
            fontFamilyCode:
              "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, monospace",
          }
        : {
            colorPrimary: '#1D4ED8',
            colorLink: '#1D4ED8',
            colorBgLayout: '#F6F8FB',
            colorBgContainer: '#FFFFFF',
            colorBgElevated: '#FFFFFF',
            colorBorder: '#DCE3EE',
            colorBorderSecondary: '#E7ECF4',
            colorText: '#111827',
            colorTextSecondary: '#4B5563',
            borderRadius: 6,
            boxShadow: 'none',
            boxShadowSecondary: 'none',
            fontFamily:
              "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif",
            fontFamilyCode:
              "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, monospace",
          },
      components: {
        Layout: {
          headerBg: isDark ? '#0B1D36' : '#183F6F',
          bodyBg: isDark ? '#080F1C' : '#F6F8FB',
          footerBg: isDark ? '#111C2E' : '#FFFFFF',
        },
        Card: {
          boxShadowTertiary: 'none',
          borderRadiusLG: 6,
        },
        Button: {
          borderRadius: 6,
          defaultShadow: 'none',
          primaryShadow: 'none',
          dangerShadow: 'none',
        },
        Table: {
          headerBg: isDark ? '#16233A' : '#F8FAFC',
          headerColor: isDark ? '#94A3B8' : '#4B5563',
          headerSplitColor: 'transparent',
          borderColor: isDark ? '#243856' : '#DCE3EE',
          rowHoverBg: isDark ? '#16233A' : '#F8FAFC',
        },
        Modal: {
          borderRadiusLG: 6,
          boxShadow: isDark
            ? '0 0 0 1px #243856'
            : '0 0 0 1px #DCE3EE',
        },
        Tabs: {
          inkBarColor: isDark ? '#60A5FA' : '#183F6F',
          itemSelectedColor: isDark ? '#60A5FA' : '#183F6F',
        },
        Segmented: {
          borderRadius: 6,
          borderRadiusSM: 4,
          trackBg: isDark ? '#16233A' : '#EEF2F8',
          itemSelectedBg: isDark ? '#1A2942' : '#FFFFFF',
        },
      },
    }),
    [isDark],
  );

  const routes = (
    <AppShell>
      <Routes>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/cashier" element={<CashierPage />} />
        <Route path="/sap-posting" element={<SapPostingPage />} />
        <Route path="/case-study" element={<CaseStudyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );

  return (
    <ConfigProvider locale={locale === 'id' ? idID : enUS} theme={themeConfig}>
      {initialEntries ? (
        <MemoryRouter
          initialEntries={initialEntries}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          {routes}
        </MemoryRouter>
      ) : (
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          {routes}
        </BrowserRouter>
      )}
    </ConfigProvider>
  );
}
