"use server";

import { z } from "zod";
import { aiPortfolioReview } from "@/ai/flows/ai-portfolio-review";

const portfolioSchema = z.object({
  portfolioUrl: z.string().url({ message: "Please enter a valid URL." }),
});

export async function getPortfolioReview(
  prevState: { feedback: string; error: string },
  formData: FormData
) {
  const validatedFields = portfolioSchema.safeParse({
    portfolioUrl: formData.get("portfolioUrl"),
  });

  if (!validatedFields.success) {
    return {
      feedback: "",
      error: validatedFields.error.flatten().fieldErrors.portfolioUrl?.[0] || "Invalid input.",
    };
  }

  try {
    const result = await aiPortfolioReview({
      portfolioUrl: validatedFields.data.portfolioUrl,
    });
    return {
      feedback: result.feedback,
      error: "",
    };
  } catch (error) {
    console.error("AI Portfolio Review Error:", error);
    return {
      feedback: "",
      error: "An unexpected error occurred while reviewing the portfolio. Please try again later.",
    };
  }
}
