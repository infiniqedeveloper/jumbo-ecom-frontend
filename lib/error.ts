function readMessage(message: unknown): string {
  if (typeof message === "string") return message.trim();
  if (typeof message === "number" || typeof message === "boolean") {
    return String(message);
  }
  if (Array.isArray(message)) {
    return message.map(readMessage).filter(Boolean).join(" ");
  }
  if (message && typeof message === "object" && "message" in message) {
    const nested = (message as { message: unknown }).message;
    if (nested !== message) return readMessage(nested);
  }
  return "";
}

export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string => {
  if (typeof error === "string" || Array.isArray(error)) {
    return readMessage(error) || fallback;
  }

  if (!error || typeof error !== "object") {
    return fallback;
  }

  const maybeAxios = error as {
    response?: { data?: { message?: unknown } };
    message?: unknown;
  };

  return (
    readMessage(maybeAxios.response?.data?.message) ||
    readMessage(maybeAxios.message) ||
    fallback
  );
};
