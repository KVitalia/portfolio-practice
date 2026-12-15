import fs from "node:fs";
import path from "node:path";
import * as React from "react";
import Markdoc, { type Config } from "@markdoc/markdoc";
import Image from "next/image";
import probeImageSize from "probe-image-size";
import { reader, getPreviewReader, previewImageSrc } from "@/lib/work";

type CaseImageProps = {
  src: string;
  alt: string;
};

/** A proxied preview image (see `previewImageSrc`) has no local file to probe for its size, so it renders as a plain `<img>` instead of going through `next/image`. */
function CaseImage({ src, alt }: CaseImageProps) {
  if (src.startsWith("/api/preview-image/")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className="h-auto w-full rounded-card" />;
  }

  const buffer = fs.readFileSync(path.join(process.cwd(), "public", src));
  const size = probeImageSize.sync(buffer);

  if (!size) return null;

  return (
    <Image
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      className="h-auto w-full rounded-card"
    />
  );
}

const markdocConfig: Config = {
  nodes: {
    ...Markdoc.nodes,
    image: { ...Markdoc.nodes.image, render: "CaseImage" },
  },
};

/** Renders a published case's Markdoc body, images included, in the order written in the admin. */
export async function CaseContent({ slug }: { slug: string }) {
  "use cache";

  const entry = await reader.collections.work.read(slug, { resolveLinkedFiles: true });

  if (!entry || entry.draft) return null;

  const content = Markdoc.transform(entry.caseText.node, markdocConfig);

  return (
    <div className="flex flex-col gap-4 text-body text-ink">
      {Markdoc.renderers.react(content, React, {
        components: { CaseImage },
      })}
    </div>
  );
}

/**
 * Renders a case's Markdoc body for a Draft Mode preview, regardless of its `draft` flag.
 * Reads straight from GitHub's `main` branch via `getPreviewReader()` when available, so edits
 * pushed after the last deploy still show, and proxies inline images through
 * `/api/preview-image` since this deployment's bundled files may not have them yet. Only meant
 * to be rendered while Draft Mode is enabled.
 */
export async function PreviewCaseContent({ slug }: { slug: string }) {
  const previewReader = await getPreviewReader();
  const activeReader = previewReader ?? reader;
  const entry = await activeReader.collections.work.read(slug, { resolveLinkedFiles: true });

  if (!entry) return null;

  if (previewReader) {
    for (const node of entry.caseText.node.walk()) {
      if (node.type === "image" && typeof node.attributes.src === "string") {
        node.attributes.src = previewImageSrc(node.attributes.src);
      }
    }
  }

  const content = Markdoc.transform(entry.caseText.node, markdocConfig);

  return (
    <div className="flex flex-col gap-4 text-body text-ink">
      {Markdoc.renderers.react(content, React, {
        components: { CaseImage },
      })}
    </div>
  );
}
