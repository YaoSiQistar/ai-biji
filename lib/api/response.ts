import type { ErrorCode } from "@/lib/api/errors";

export type ApiSuccess<Data> = {
  ok: true;
  data: Data;
};

export type ApiFailure = {
  ok: false;
  error: {
    code: ErrorCode;
    message: string;
    details?: unknown;
  };
};

export type ApiResponse<Data> = ApiSuccess<Data> | ApiFailure;

export const ok = <Data>(data: Data): ApiSuccess<Data> => ({
  ok: true,
  data,
});

export const fail = (code: ErrorCode, message: string, details?: unknown): ApiFailure => ({
  ok: false,
  error: {
    code,
    message,
    ...(details ? { details } : {}),
  },
});
