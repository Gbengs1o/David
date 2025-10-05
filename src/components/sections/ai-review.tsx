"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { getPortfolioReview } from "@/app/actions";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Loader2 } from "lucide-react";
import { profileData } from "@/lib/data";

const initialState = {
  feedback: "",
  error: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Reviewing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get AI Review
        </>
      )}
    </Button>
  );
}

export const AiReview = () => {
  const { toast } = useToast();
  const [state, formAction] = useFormState(getPortfolioReview, initialState);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <Section id="ai-review" title="AI Portfolio Review">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline">Get AI Feedback</CardTitle>
            <CardDescription>
              Enter this portfolio's URL to get an AI-powered review based on industry best practices.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              name="portfolioUrl"
              type="url"
              placeholder="https://..."
              defaultValue={profileData.cvUrl}
              required
            />
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
        {state.feedback && (
          <CardContent>
            <div className="mt-6 rounded-lg border bg-background p-4">
              <h4 className="mb-2 font-headline font-semibold">AI Feedback:</h4>
              <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                {state.feedback}
              </p>
            </div>
          </CardContent>
        )}
      </Card>
    </Section>
  );
};
