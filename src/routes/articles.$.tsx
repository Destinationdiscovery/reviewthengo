import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy article URLs still receiving traffic (GA Dec 20, 2026).
export const Route = createFileRoute("/articles/$")({
  beforeLoad: () => {
    throw redirect({ href: "/free-guide", statusCode: 301 });
  },
  component: () => null,
});
