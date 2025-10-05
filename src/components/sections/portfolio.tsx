import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import { Logo } from "../logo";

export const Portfolio = () => {
  return (
    <Section id="portfolio" title={portfolioData.title}>
      <p className="max-w-2xl text-muted-foreground">
        {portfolioData.description}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.projects.map((project, index) => (
          <Card key={index} className="group overflow-hidden">
            <CardHeader className="p-0">
              <Link href={project.url} target="_blank" className="relative block h-48 w-full overflow-hidden bg-card">
                <div className="flex h-full items-center justify-center p-4">
                  <Logo className="h-16 w-auto transition-transform duration-300 group-hover:scale-105" />
                </div>
              </Link>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="mb-2 text-lg font-headline">{project.title}</CardTitle>
              <Button variant="link" asChild className="p-0 h-auto">
                <Link href={project.url} target="_blank">
                  View Project
                  <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
};
