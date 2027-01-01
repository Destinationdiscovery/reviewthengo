import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

// Legacy URL still receiving traffic (GA Dec 19-20, 2026). The old article
// list goes to the free guide. Single articles are children of this route,
// so they must not be caught here: articles.$.tsx decides those.
export const Route = createFileRoute("/articles")({
  beforeLoad: ({ location }) => {
    if (location.pathname.replace(/\/+$/, "") === "/articles") {
      throw redirect({ href: "/free-guide", statusCode: 301 });
    }
  },
  component: Outlet,
});
