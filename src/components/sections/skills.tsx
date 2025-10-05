import { Section } from "@/components/ui/section";
import { skillsData } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export const Skills = () => {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">Soft Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {skillsData.soft.map((skill, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">{skill}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">Hard Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              {skillsData.hard.map((category, index) => (
                <div key={index}>
                  <h4 className="mb-3 font-semibold">{category.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
};
