import axios from "axios";

import { apiHeaders, env } from "@/lib/config";

const axiosBase = axios.create({
  baseURL: env.apiUrl,
  headers: apiHeaders,
  paramsSerializer: {
    indexes: null,
  },
});

export default axiosBase;
