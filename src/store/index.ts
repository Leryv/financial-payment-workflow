import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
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
    return {
      ...base,
      ...parsed,
      validationError: null,
      actionNotice: null,
    };
  } catch {
    return undefined;
  }
}

export function createAppStore(preloadedWorkflowState?: WorkflowState) {
  return configureStore({
    reducer: {
      workflow: workflowReducer,
    },
    preloadedState: preloadedWorkflowState
      ? { workflow: preloadedWorkflowState }
      : undefined,
  });
}

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const store = createAppStore(loadPersistedWorkflowState());

if (typeof window !== 'undefined') {
  let lastSaved = '';
  store.subscribe(() => {
    try {
      const current = store.getState().workflow;
      const serialized = JSON.stringify(current);
      if (serialized === lastSaved) {
        return;
      }
      lastSaved = serialized;
      window.localStorage.setItem(STORAGE_KEY, serialized);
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
