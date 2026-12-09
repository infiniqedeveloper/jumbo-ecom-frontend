"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type ListingStore = Record<string, unknown>;

interface ListingContextValue {
  setModuleState: (module: string, newState: unknown) => void;
  consumeModuleState: <T>(module: string) => T | null;
  peekModuleState: <T>(module: string) => T | null;
}

const ListingContext = createContext<ListingContextValue | undefined>(
  undefined,
);

export const ListingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [listingState, setListingState] = useState<ListingStore>({});
  const listingStateRef = useRef<ListingStore>({});

  useEffect(() => {
    listingStateRef.current = listingState;
  }, [listingState]);

  const setModuleState = useCallback((module: string, newState: unknown) => {
    setListingState((prev) => {
      const next = { ...prev, [module]: newState };
      listingStateRef.current = next;
      return next;
    });
  }, []);

  const consumeModuleState = useCallback(<T,>(module: string): T | null => {
    const state = listingStateRef.current[module] as T | undefined;

    if (!state) return null;

    setListingState((prev) => {
      const copy = { ...prev };
      delete copy[module];
      listingStateRef.current = copy;
      return copy;
    });

    return state;
  }, []);

  const peekModuleState = useCallback(<T,>(module: string): T | null => {
    return (listingStateRef.current[module] as T | undefined) ?? null;
  }, []);

  return (
    <ListingContext.Provider
      value={{ setModuleState, consumeModuleState, peekModuleState }}
    >
      {children}
    </ListingContext.Provider>
  );
};

export const useListing = () => {
  const ctx = useContext(ListingContext);

  if (!ctx) {
    throw new Error("useListing must be used inside a ListingProvider");
  }

  return ctx;
};

export const useListingState = <T extends Record<string, unknown>>(
  module: string,
  defaults: T,
): [
  T,
  () => void,
  <K extends keyof T>(key: K, value: T[K]) => void,
  React.Dispatch<React.SetStateAction<T>>,
] => {
  const { setModuleState, consumeModuleState, peekModuleState } = useListing();

  const [state, setState] = useState<T>(() => {
    const saved = peekModuleState<Partial<T>>(module);
    return saved ? ({ ...defaults, ...saved } as T) : defaults;
  });

  const stateRef = useRef<T>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    consumeModuleState(module);
  }, [consumeModuleState, module]);

  const saveState = useCallback(() => {
    setModuleState(module, stateRef.current);
  }, [module, setModuleState]);

  const updateListing = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  }, []);

  return [state, saveState, updateListing, setState];
};
