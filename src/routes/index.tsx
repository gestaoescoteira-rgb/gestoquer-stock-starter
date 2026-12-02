import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GESTOQUE" },
      { name: "description", content: "GESTOQUE — projeto em branco, pronto para começar." },
      { property: "og:title", content: "GESTOQUE" },
      { property: "og:description", content: "GESTOQUE — projeto em branco, pronto para começar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <h1 className="text-4xl font-semibold tracking-tight text-foreground">GESTOQUE</h1>
    </main>
  );
}
