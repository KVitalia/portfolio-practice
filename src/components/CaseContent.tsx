import fs from "node:fs";
import path from "node:path";
import * as React from "react";
import Markdoc, { type Config } from "@markdoc/markdoc";
import Image from "next/image";
import probeImageSize from "probe-image-size";
import { reader } from "@/lib/work";

type CaseImageProps = {
  src: string;
  alt: string;
};

function CaseImage({ src, alt }: CaseImageProps) {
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
