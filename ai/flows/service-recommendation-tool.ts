'use server';
/**
 * @fileOverview A service recommendation tool that suggests Flarebytes services based on user input.
 *
 * - recommendServices - A function that handles the service recommendation process.
 * - RecommendServicesInput - The input type for the recommendServices function.
 * - RecommendServicesOutput - The return type for the recommendServices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendServicesInputSchema = z.object({
  userInput: z
    .string()
    .describe('The user input describing their project needs.'),
});
export type RecommendServicesInput = z.infer<typeof RecommendServicesInputSchema>;

const RecommendServicesOutputSchema = z.object({
  suggestedServices: z
    .string()
    .describe('A list of suggested Flarebytes services based on user input.'),
  reasoning: z.string().describe('The AI reasoning for suggesting these services.'),
});
export type RecommendServicesOutput = z.infer<typeof RecommendServicesOutputSchema>;

export async function recommendServices(input: RecommendServicesInput): Promise<RecommendServicesOutput> {
  return recommendServicesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendServicesPrompt',
  input: {schema: RecommendServicesInputSchema},
  output: {schema: RecommendServicesOutputSchema},
  prompt: `You are an AI assistant specializing in recommending services offered by Flarebytes.
  Flarebytes offers the following services:
  - Website Development (Single Page, Portfolio, Business/Company, Blog, E-commerce, Custom Web App, Landing Page Design, Website Redesign/Upgrade, SEO Setup)
  - Minecraft Server Services (Full Server Setups, Plugin Installation/Configuration, Permission Setup, Scoreboard Setup, BungeeCord Setup, Optimization, Custom Commands/Datapack Setup, Spawn Build)
  - Discord Bot Development (Basic Bot, Moderation Bot, Ticket System Bot, Economy Bot, Music Bot, Custom Feature Bot, Bot Dashboard, Hosting)
  - Hosting Services (Website Hosting, Minecraft Hosting, Discord Bot Hosting, VPS Hosting)
  - Marketplace Digital Services (Logo Design, Banner Design, Server Icon, Thumbnail Pack, UI/UX Design)
  - Premium Membership (Priority service, Faster delivery, 20% discount, Free update, Premium badge)

  Based on the user's project needs, suggest the most appropriate Flarebytes services and explain your reasoning.

  User Input: {{{userInput}}}
`,
});

const recommendServicesFlow = ai.defineFlow(
  {
    name: 'recommendServicesFlow',
    inputSchema: RecommendServicesInputSchema,
    outputSchema: RecommendServicesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
