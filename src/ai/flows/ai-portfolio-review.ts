'use server';

/**
 * @fileOverview Provides an AI-powered portfolio review flow.
 *
 * - aiPortfolioReview - A function that takes a portfolio URL and returns feedback.
 * - AiPortfolioReviewInput - The input type for the aiPortfolioReview function.
 * - AiPortfolioReviewOutput - The return type for the aiPortfolioReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPortfolioReviewInputSchema = z.object({
  portfolioUrl: z
    .string()
    .url()
    .describe('The URL of the portfolio website to review.'),
});
export type AiPortfolioReviewInput = z.infer<typeof AiPortfolioReviewInputSchema>;

const AiPortfolioReviewOutputSchema = z.object({
  feedback: z
    .string()
    .describe('AI-generated feedback on the portfolio, based on industry best practices.'),
});
export type AiPortfolioReviewOutput = z.infer<typeof AiPortfolioReviewOutputSchema>;

export async function aiPortfolioReview(input: AiPortfolioReviewInput): Promise<AiPortfolioReviewOutput> {
  return aiPortfolioReviewFlow(input);
}

const aiPortfolioReviewPrompt = ai.definePrompt({
  name: 'aiPortfolioReviewPrompt',
  input: {schema: AiPortfolioReviewInputSchema},
  output: {schema: AiPortfolioReviewOutputSchema},
  prompt: `You are a professional web development consultant providing feedback on portfolio websites.

  Review the portfolio at the following URL: {{{portfolioUrl}}}

  Provide detailed feedback on the site's design, user experience, content, and technical implementation, based on industry best practices.
  Suggest specific improvements the portfolio owner can make to increase their chances of getting hired.
  Focus on actionable advice and constructive criticism.
`,
});

const aiPortfolioReviewFlow = ai.defineFlow(
  {
    name: 'aiPortfolioReviewFlow',
    inputSchema: AiPortfolioReviewInputSchema,
    outputSchema: AiPortfolioReviewOutputSchema,
  },
  async input => {
    const {output} = await aiPortfolioReviewPrompt(input);
    return output!;
  }
);
