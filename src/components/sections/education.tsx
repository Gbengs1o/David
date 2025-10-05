import { Section } from "@/components/ui/section";
import { educationData } from "@/lib/data";
import { GraduationCap } from "lucide-react";

export const Education = () => {
  return (
    <Section id="education" title="Education">
      <div className="relative flex flex-col gap-12">
        <div className="absolute left-4 top-4 -bottom-4 w-px bg-border" />
        {educationData.map((item, index) => (
          <div key={index} className="relative flex items-start gap-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border bg-background">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <h3 className="font-headline font-semibold">{item.institution}</h3>
                <p className="text-sm text-muted-foreground">{item.degree}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{item.date}</span>
                <span>&bull;</span>
                <span>{item.location}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
