import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import {
  LOCALE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  createInitialUiState,
  loadInitialLocale,
  loadInitialTheme,
  uiReducer,
  type UiState,
} from './uiSlice';
import {
  createInitialWorkflowState,
  resetMockData,
  workflowReducer,
  type WorkflowState,
} from './workflowSlice';

export const STORAGE_KEY = 'andika_p02_redux_state_v1';

function loadPersistedWorkflowState(): WorkflowState | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return undefined;
    }
    const parsed = JSON.parse(raw) as Partial<WorkflowState>;
    if (!Array.isArray(parsed.lpts) || !Array.isArray(parsed.vouchers)) {
      return undefined;
    }
    const base = createInitialWorkflowState();
    const mergedLpts = parsed.lpts.map((lpt, index) => {
      const fallback = base.lpts[index];
      return {
        ...lpt,
        payeeLabel: lpt.payeeLabel ?? fallback?.payeeLabel ?? 'Illustrative Vendor (mock)',
        categoryLabel: lpt.categoryLabel ?? fallback?.categoryLabel ?? 'Operations',
        amount: typeof lpt.amount === 'number' ? lpt.amount : (fallback?.amount ?? 5000000),
        dueDate: lpt.dueDate ?? fallback?.dueDate ?? '2026-12-31',
        referenceNote: lpt.referenceNote ?? 'Mock submission note',
      };
    });
    const mergedVouchers = parsed.vouchers.map((v) => ({
      ...v,
      payeeLabel: v.payeeLabel ?? 'Illustrative Vendor (mock)',
      categoryLabel: v.categoryLabel ?? 'Operations',
      amount: typeof v.amount === 'number' ? v.amount : 5000000,
      sapDocumentId: v.sapDocumentId ?? null,
    }));

    return {
      ...base,
      ...parsed,
      lpts: mergedLpts,
      vouchers: mergedVouchers,
      validationError: null,
      actionNotice: null,
      lastSapSyncResults: [],
    };
  } catch {
    return undefined;
  }
}

export function createAppStore(
  preloadedWorkflowState?: WorkflowState,
  preloadedUiState?: UiState,
) {
  return configureStore({
    reducer: {
      workflow: workflowReducer,
      ui: uiReducer,
    },
    preloadedState: {
      workflow: preloadedWorkflowState ?? createInitialWorkflowState(),
      ui: preloadedUiState ?? createInitialUiState(),
    },
  });
}

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const store = createAppStore(loadPersistedWorkflowState(), {
  locale: loadInitialLocale(),
  theme: loadInitialTheme(),
});

if (typeof window !== 'undefined') {
  let lastSavedWorkflow = '';
  let lastSavedLocale = store.getState().ui.locale;
  let lastSavedTheme = store.getState().ui.theme;

  store.subscribe(() => {
    try {
      const state = store.getState();
      const serialized = JSON.stringify(state.workflow);
      if (serialized !== lastSavedWorkflow) {
        lastSavedWorkflow = serialized;
        window.localStorage.setItem(STORAGE_KEY, serialized);
      }

      if (state.ui.locale !== lastSavedLocale) {
        lastSavedLocale = state.ui.locale;
        window.localStorage.setItem(LOCALE_STORAGE_KEY, state.ui.locale);
      }

      if (state.ui.theme !== lastSavedTheme) {
        lastSavedTheme = state.ui.theme;
        window.localStorage.setItem(THEME_STORAGE_KEY, state.ui.theme);
      }
    } catch {
      // Ignore storage errors in restricted environments.
    }
  });
}

export function clearPersistedDemoState(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors.
  }
}

export function resetAndClearMockData(dispatch: AppDispatch): void {
  clearPersistedDemoState();
  dispatch(resetMockData());
}

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
