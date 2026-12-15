import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { githubRepo } from "@/lib/work";

const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/**
 * Opened from the Keystatic admin's "Preview" link (the `work` collection's `previewUrl`).
 * Enables Draft Mode and sends the browser to the case's own page, which then reads the
 * case straight from GitHub instead of this deployment's bundled files — see `getPreviewWork`
 * in `src/lib/work.ts`. Authorization is the editor's own Keystatic sign-in: outside local
 * dev, a request needs the `keystatic-gh-access-token` cookie Keystatic's admin already sets.
 */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  if (!slug || !slugPattern.test(slug)) {
    return new Response("Invalid slug", { status: 400 });
  }

  if (githubRepo) {
    const token = (await cookies()).get("keystatic-gh-access-token")?.value;
    if (!token) {
      return new Response("Sign in to the Keystatic admin first", { status: 401 });
    }
  }

  const draft = await draftMode();
  draft.enable();

  redirect(`/work/${slug}`);
}
