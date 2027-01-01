import { createFileRoute, notFound } from "@tanstack/react-router";
import DisruptionPage from "@/components/site/DisruptionPage";
import { findDisruption } from "@/lib/disruptions";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/disruptions/$event")({
  loader: ({ params }) => {
    const event = findDisruption(params.event);
    if (!event) throw notFound();
    return { slug: event.slug };
  },
  head: ({ params }) => {
    const event = findDisruption(params.event);
    if (!event) return {};
    return pageHead({ title: `${event.name} Flight Delays And Cancellations: What To Do | ReviewThenGo`, description: event.directAnswer, path: `/disruptions/${event.slug}`, modified: event.modified, css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:event.name,path:`/disruptions/${event.slug}`}] });
  },
  component: () => {
    const { slug } = Route.useLoaderData();
    const event = findDisruption(slug);
    return event ? <DisruptionPage event={event} /> : null;
  },
});
