import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL still receiving traffic (GA Dec 19-20, 2026). Send visitors
// to the free guide instead of a 404.
export const Route = createFileRoute("/articles")({
  beforeLoad: () => {
    throw redirect({ href: "/free-guide", statusCode: 301 });
  },
  component: () => null,
});
