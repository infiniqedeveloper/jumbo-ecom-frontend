import axios from "axios";

import { env } from "@/lib/config";
import type { GstinCheckResponse } from "@/types/gstin";

export const checkGstin = async (
  gstFormatted: string,
  signal?: AbortSignal,
): Promise<GstinCheckResponse> => {
  const apiKey = env.gstinApiKey;

  if (!apiKey) {
    throw new Error("GST verification is not configured.");
  }

  const response = await axios.get<GstinCheckResponse>(
    `https://sheet.gstincheck.co.in/check/${apiKey}/${gstFormatted}`,
    { signal },
  );

  return response.data;
};
