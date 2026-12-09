import { saveAs } from "file-saver";

export async function downloadFromUrl(url: string, filename: string) {
  const proxyUrl = new URL("/api/download", window.location.origin);

  proxyUrl.searchParams.set("url", url);
  proxyUrl.searchParams.set("filename", filename);

  const response = await fetch(proxyUrl);

  if (!response.ok) {
    throw new Error("Failed to download file");
  }

  const blob = await response.blob();

  saveAs(blob, filename);
}

export function saveBlob(blob: Blob, filename: string) {
  saveAs(blob, filename);
}
