import { Suspense } from "react";
import { connection } from "next/server";

// Keystatic's admin UI reads request-time data, so this opts the layout out of
// static prerendering — without it, `cacheComponents` fails the build on /keystatic
// asking for a Suspense boundary around the dynamic access.
async function Dynamic({ children }: { children: React.ReactNode }) {
  await connection();
  return <>{children}</>;
}

export default function KeystaticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <style>{`html, body { margin: 0; height: 100%; }`}</style>
        <Suspense>
          <Dynamic>{children}</Dynamic>
        </Suspense>
      </body>
    </html>
  );
}
