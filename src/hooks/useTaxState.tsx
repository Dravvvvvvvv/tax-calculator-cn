"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

import type { TaxInputs, TaxAction } from "@/types/tax";
import { DEFAULT_INPUTS } from "@/types/tax";

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------

function taxReducer(state: TaxInputs, action: TaxAction): TaxInputs {
  switch (action.type) {
    case "SET_MONTHLY_SALARY":
      return { ...state, monthlySalary: action.payload };

    case "SET_ANNUAL_BONUS":
      return { ...state, annualBonus: action.payload };

    case "SET_SOCIAL_INSURANCE":
      return { ...state, socialInsurance: action.payload };

    case "SET_SPECIAL_DEDUCTION":
      return {
        ...state,
        specialDeductions: {
          ...state.specialDeductions,
          [action.payload.key]: action.payload.value,
        },
      };

    case "SET_CITY_TIER":
      return { ...state, cityTier: action.payload };

    case "LOAD_STATE":
      return {
        ...state,
        ...action.payload,
        specialDeductions: {
          ...state.specialDeductions,
          ...(action.payload.specialDeductions ?? {}),
        },
      };

    case "RESET":
      return DEFAULT_INPUTS;

    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface TaxContextValue {
  state: TaxInputs;
  dispatch: Dispatch<TaxAction>;
}

const TaxContext = createContext<TaxContextValue | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function TaxProvider({
  children,
  initialState,
}: {
  children: ReactNode;
  initialState?: TaxInputs;
}) {
  const [state, dispatch] = useReducer(
    taxReducer,
    initialState ?? DEFAULT_INPUTS
  );

  return (
    <TaxContext.Provider value={{ state, dispatch }}>
      {children}
    </TaxContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useTax(): TaxContextValue {
  const ctx = useContext(TaxContext);
  if (!ctx) {
    throw new Error("useTax must be used within a <TaxProvider>");
  }
  return ctx;
}
