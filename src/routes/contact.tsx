import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, seoHead } from "../playora/seo-pages";

export const Route = createFileRoute("/contact")({
  head: () => seoHead("contact"),
  component: () => <SeoPage page="contact" />,
});
