const CONTACT_NO_KEY = "authContactNo";

export function readContactNo() {
  if (typeof window === "undefined") return "";

  return sessionStorage.getItem(CONTACT_NO_KEY) ?? "";
}

export function writeContactNo(contactNo: string) {
  if (typeof window === "undefined") return;

  if (contactNo) {
    sessionStorage.setItem(CONTACT_NO_KEY, contactNo);
    return;
  }

  sessionStorage.removeItem(CONTACT_NO_KEY);
}
