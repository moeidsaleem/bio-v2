import { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Work & Portfolio | Moeid Saleem Khan - Startups I've Scaled",
  description:
    "Portfolio of Moeid Saleem Khan: Searchie.ai, Streamlane, Dubizzo, Big Marker, Digital Pakistan and more. See the startups and enterprises I've helped build and scale.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        tag="Portfolio"
        title="Work &"
        titleHighlight="Projects"
        description="From concept to production - startups and enterprises I've helped build, scale, and transform."
      />
      <PortfolioGrid />
      <CTASection />
    </>
  );
}
