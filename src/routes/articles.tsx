import { createFileRoute, notFound } from "@tanstack/react-router";

// Old articles index has no current matching page: real 404.
export const Route = createFileRoute("/articles")({
  beforeLoad: () => {
    throw notFound();
  },
  component: () => null,
});
