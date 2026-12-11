import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, seoHead } from "../playora/seo-pages";

export const Route = createFileRoute("/about")({
  head: () => seoHead("about"),
  component: () => <SeoPage page="about" />,
});
