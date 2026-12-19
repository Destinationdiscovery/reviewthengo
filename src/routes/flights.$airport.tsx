import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import AirportPage from "@/components/site/AirportPage";
import {
  airportDescription,
  airportFaq,
  airportPath,
  airportSlug,
  airportTitle,
  findAirport,
  shortAirportName,
} from "@/lib/airport-pages";
import { LAUNCH_AIRPORTS, LATEST_DAY } from "@/lib/board";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

// One page per launch airport: /flights/toronto-pearson-yyz,
// /flights/london-heathrow-lhr, and so on for all 54. A bare code
// (/flights/yyz) or any slug ending in the code redirects to the
// canonical page; anything else is a real 404.
export const Route = createFileRoute("/flights/$airport")({
  loader: ({ params }) => {
    const airport = findAirport(params.airport, LAUNCH_AIRPORTS);
    if (!airport) throw notFound();
    if (params.airport !== airportSlug(airport)) {
      throw redirect({ href: airportPath(airport), statusCode: 301 });
    }
    return { iata: airport.iata };
  },
  head: ({ params }) => {
    const airport = findAirport(params.airport, LAUNCH_AIRPORTS);
    if (!airport) return {};
    return pageHead({
      title: airportTitle(airport),
      description: airportDescription(airport),
      path: airportPath(airport),
      modified: LATEST_DAY.date,
      css: toolsCss,
      faq: airportFaq(airport),
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Airports", path: "/flights" },
        {
          name: `${shortAirportName(airport)} (${airport.iata})`,
          path: airportPath(airport),
        },
      ],
    });
  },
  component: AirportRoute,
});

function AirportRoute() {
  const { iata } = Route.useLoaderData();
  const airport = LAUNCH_AIRPORTS.find((a) => a.iata === iata);
  if (!airport) return null;
  return <AirportPage airport={airport} />;
}
