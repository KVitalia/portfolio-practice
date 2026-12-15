import { draftMode } from "next/headers";
import { PreviewBanner } from "./PreviewBanner";

/** Reads Draft Mode (a dynamic API, so this is wrapped in `<Suspense>` in the root layout) and renders `PreviewBanner` only while it's on. */
export async function PreviewBannerGate() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return <PreviewBanner />;
}
