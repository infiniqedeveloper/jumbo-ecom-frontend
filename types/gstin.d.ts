export interface GstinPrincipalAddressDetails {
  pncd?: string | null;
  stcd?: string | null;
  dst?: string | null;
  loc?: string | null;
  bnm?: string | null;
  st?: string | null;
}

export interface GstinPrincipalAddress {
  adr?: string | null;
  addr?: GstinPrincipalAddressDetails | null;
}

export interface GstinCheckData {
  gstin?: string | null;
  lgnm?: string | null;
  tradeNam?: string | null;
  sts?: string | null;
  pradr?: GstinPrincipalAddress | null;
  errorMsg?: string | null;
  ntcrbs?: string | null;
  adhrVFlag?: string | null;
  stj?: string | null;
  dty?: string | null;
  cxdt?: string | null;
  nba?: string[] | null;
  ekycVFlag?: string | null;
  cmpRt?: string | null;
  rgdt?: string | null;
  ctb?: string | null;
  isFieldVisitConducted?: string | null;
  adhrVdt?: string | null;
  ctj?: string | null;
  einvoiceStatus?: string | null;
  lstupdt?: string | null;
  adadr?: unknown[] | null;
  ctjCd?: string | null;
  stjCd?: string | null;
}

export interface GstinCheckResponse {
  flag: boolean;
  message: string;
  data?: GstinCheckData | null;
  errorMsg?: string | null;
}
