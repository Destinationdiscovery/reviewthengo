import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL still receiving traffic (GA Dec 19-20, 2026). Send visitors
// to the live delayed and cancelled flight board instead of a 404.
export const Route = createFileRoute("/before-you-fly")({
  beforeLoad: () => {
    throw redirect({ href: "/flight-status", statusCode: 301 });
  },
  component: () => null,
});
