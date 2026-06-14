import { createFileRoute } from "@tanstack/react-router";
import { CurtainLoader } from "@/components/ui/CurtainLoader";
import { EditorialCursor } from "@/components/layout/EditorialCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  About,
  Contact,
  Experience,
  Education,
  Certifications,
  Hero,
  Projects,
  Skills,
} from "@/components/sections";
import { useLenis } from "@/hooks/useLenis";
import { site } from "@/config/site.config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.name} — ${site.shortTitle}` },
      {
        name: "description",
        content: `${site.name} is a ${site.title.toLowerCase()} based in ${site.location}. Building thoughtful digital products with clean code and considered design.`,
      },
      { property: "og:title", content: `${site.name} — ${site.shortTitle}` },
      {
        property: "og:description",
        content: `${site.name} is a ${site.title.toLowerCase()} based in ${site.location}. Building thoughtful digital products with clean code and considered design.`,
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  useLenis();

  return (
    <main className="relative bg-background">
      <CurtainLoader />
      <EditorialCursor />
      <Navbar />
      <div className="grain-overlay" aria-hidden />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
