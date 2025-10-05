import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export const Section = ({ id, title, children, className }: SectionProps) => {
  return (
    <section id={id} className={cn("flex flex-col gap-8", className)}>
      <h2 className="font-headline text-3xl font-bold text-primary">{title}</h2>
      {children}
    </section>
  );
};
