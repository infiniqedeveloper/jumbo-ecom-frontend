import axios from "axios";

import type { PostalLocation } from "@/types/postal";

interface PostalLookupResponse {
  Status?: string;
  PostOffice?: PostalLocation[] | null;
}

export async function getPostalLocation(
  pincode: string,
  signal?: AbortSignal,
): Promise<PostalLocation[] | null> {
  const { data } = await axios.get<PostalLookupResponse[]>(
    `https://api.postalpincode.in/pincode/${pincode}`,
    { signal },
  );
  const result = data?.[0];

  return result?.Status === "Success" ? (result.PostOffice ?? null) : null;
}
