"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { exitPreviewAction } from "./exitPreviewAction";

/** Shown across the site while Draft Mode is on (see `PreviewBannerGate`), so an editor previewing a draft case always knows and can leave preview mode. */
export function PreviewBanner() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleExit() {
    startTransition(async () => {
      await exitPreviewAction();
      router.refresh();
    });
  }

  return (
    <div
      role="status"
      className="flex flex-wrap items-center justify-center gap-4 border-b border-ink-muted bg-surface px-6 py-2"
    >
      <p className="text-caption text-ink">
        Preview mode — showing a draft that visitors can&apos;t see.
      </p>
      <Button
        variant="secondary"
        onClick={handleExit}
        disabled={isPending}
        disabledReason={isPending ? "Exiting preview…" : undefined}
      >
        Exit preview
      </Button>
    </div>
  );
}
