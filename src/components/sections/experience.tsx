import { Section } from "@/components/ui/section";
import { experienceData } from "@/lib/data";
import { Briefcase, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export const Experience = () => {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="relative flex flex-col gap-12">
        <div className="absolute left-4 top-4 -bottom-4 w-px bg-border" />
        {experienceData.map((item, index) => (
          <div key={index} className="relative flex items-start gap-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border bg-background">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <h3 className="font-headline font-semibold">{item.company}</h3>
                <p className="text-sm text-muted-foreground">{item.title}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{item.date}</span>
                <span>&bull;</span>
                <span>{item.location}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              {item.url && (
                <Button variant="link" asChild className="p-0 h-auto self-start mt-2">
                  <Link href={item.url} target="_blank">
                    View Website
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
