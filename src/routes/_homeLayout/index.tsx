import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_homeLayout/")({
  component: HomePage,
});

function HomePage() {
  return <main>Hello "/_homeLayout/"!</main>;
}
