import { useCallback, useState } from "react";

export type ModalState<TType extends string, TData> = {
  type: TType | null;
  data: TData | null;
};

const closedModalState = <TType extends string, TData>(): ModalState<
  TType,
  TData
> => ({
  type: null,
  data: null,
});

export function useModal<TType extends string, TData = void>() {
  const [modal, setModal] =
    useState<ModalState<TType, TData>>(closedModalState);

  const openModal = useCallback((type: TType, data?: TData) => {
    setModal({
      type,
      data: (data ?? null) as TData | null,
    });
  }, []);

  const closeModal = useCallback(() => {
    setModal(closedModalState);
  }, []);

  const setOpen = useCallback(
    (open: boolean) => {
      if (!open) closeModal();
    },
    [closeModal],
  );

  const isOpen = useCallback(
    (type: TType) => modal.type === type,
    [modal.type],
  );

  return {
    modal,
    openModal,
    closeModal,
    setOpen,
    isOpen,
    isAnyOpen: modal.type !== null,
  };
}
