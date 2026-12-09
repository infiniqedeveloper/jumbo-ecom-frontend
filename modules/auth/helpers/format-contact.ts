export function formatIndianContactHidden(mobile?: string) {
  if (!mobile) return "";

  const digits = mobile.replace(/\D/g, "");

  if (digits.length !== 10) return mobile;

  const lastFour = digits.slice(-4);

  return `+91 XXXXXX${lastFour}`;
}
