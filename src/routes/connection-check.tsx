import { createFileRoute, redirect } from "@tanstack/react-router";

// Probe URL seen in GA Dec 21, 2026. Send to home instead of 404.
export const Route = createFileRoute("/connection-check")({
  beforeLoad: () => {
    throw redirect({ href: "/", statusCode: 301 });
  },
  component: () => null,
});
