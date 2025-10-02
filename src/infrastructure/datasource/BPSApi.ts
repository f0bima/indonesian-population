import axios from "axios";

const KEY = import.meta.env.VITE_BPS_KEY;

const baseUrl =
  "https://webapi.bps.go.id/v1/api/interoperabilitas/datasource/simdasi/id/25/tahun/2024/id_tabel/WVRlTTcySlZDa3lUcFp6czNwbHl4QT09/wilayah/0000000/key";

export type TErrorData = {
  code: string;
  message: string;
  errors: { field: string; message: string }[];
};

export type TApiError = Error & {
  data?: TErrorData;
};

export const BPSApi = axios.create({
  baseURL: `${baseUrl}/${KEY}`,
  timeout: 5000,
});

BPSApi.interceptors.request.use(
  (config) => {
    if (!KEY) {
      throw Error("BPS KEY Not found");
    }

    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

BPSApi.interceptors.response.use(
  (response) => {
    console.log("Response received:", response.data);
    return response;
  },
  (error) => {
    let errorData;

    if (error.response) {
      console.error("Error response:", error.response.data);
      errorData = error?.response?.data;
    } else if (error.request) {
      console.error("No response received:", error.request);
      errorData = error?.request;
    } else {
      console.error("Axios error:", error.message);
      errorData = error?.message;
    }

    return Promise.reject({
      ...error,
      data: errorData,
    } as TApiError);
  }
);
