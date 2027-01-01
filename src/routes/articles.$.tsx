import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { legacyRedirectFor } from "@/lib/legacy-redirects";

// Legacy article URLs still receiving traffic (GA Dec 20, 2026). An article
// with a matching page today redirects to it; any other one is a real 404.
// Same loader pattern as flights.$airport.tsx.
export const Route = createFileRoute("/articles/$")({
  loader: ({ params }) => {
    const target = legacyRedirectFor(`/articles/${params._splat ?? ""}`);
    if (!target) throw notFound();
    throw redirect({ href: target, statusCode: 301 });
  },
  component: () => null,
});
