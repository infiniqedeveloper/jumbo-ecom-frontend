export function needsProductConversionRate(
  customerBuyUnitId: string,
  adSellUnitId: string,
) {
  return Boolean(
    customerBuyUnitId &&
      adSellUnitId &&
      customerBuyUnitId !== adSellUnitId,
  );
}
