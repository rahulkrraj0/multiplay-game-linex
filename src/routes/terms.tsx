import { createFileRoute } from "@tanstack/react-router";
import { SeoPage, seoHead } from "../playora/seo-pages";

export const Route = createFileRoute("/terms")({
  head: () => seoHead("terms"),
  component: () => <SeoPage page="terms" />,
});
