import { cookies, draftMode } from "next/headers";
import type { NextRequest } from "next/server";
import { githubRepo } from "@/lib/work";

const contentTypes: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
};

const segmentPattern = /^[\w.-]+$/;

/**
 * Serves a case image straight from GitHub's `main` branch for a Draft Mode preview, so an
 * image uploaded or changed in Keystatic shows up before the next deploy bundles it into
 * `public/`. Only ever reachable through paths `getPreviewWork`/`PreviewCaseContent`
 * (`src/lib/work.ts`, `src/components/CaseContent.tsx`) build, and only while Draft Mode is on.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { isEnabled } = await draftMode();
  if (!isEnabled || !githubRepo) return new Response("Not found", { status: 404 });

  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return new Response("Not found", { status: 404 });

  const { path: segments } = await params;

  if (
    segments[0] !== "images" ||
    segments[1] !== "work" ||
    !segments.every((segment) => segmentPattern.test(segment))
  ) {
    return new Response("Not found", { status: 404 });
  }

  const extension = segments[segments.length - 1].split(".").pop()?.toLowerCase() ?? "";
  const contentType = contentTypes[extension];
  if (!contentType) return new Response("Not found", { status: 404 });

  const filePath = `public/${segments.join("/")}`;

  const response = await fetch(
    `https://api.github.com/repos/${githubRepo}/contents/${filePath}?ref=main`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.raw+json",
        "User-Agent": "portfolio-practice-preview",
      },
    }
  );

  if (!response.ok) return new Response("Not found", { status: 404 });

  const buffer = await response.arrayBuffer();

  return new Response(buffer, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "private, no-store",
    },
  });
}
