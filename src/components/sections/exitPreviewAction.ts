"use server";

import { draftMode } from "next/headers";

/** Disables Draft Mode, called from `PreviewBanner`'s "Exit preview" button. */
export async function exitPreviewAction() {
  const draft = await draftMode();
  draft.disable();
}
