'use server';

/**
 * @fileOverview AI-powered recipe suggestion based on user preferences.
 *
 * - suggestRecipesBasedOnPreferences - A function that suggests recipes based on user preferences, dietary restrictions, and available ingredients.
 * - SuggestRecipesInput - The input type for the suggestRecipesBasedOnPreferences function.
 * - SuggestRecipesOutput - The return type for the suggestRecipesBasedOnPreferences function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRecipesInputSchema = z.object({
  preferences: z
    .string()
    .describe('The user preferences for the recipes, e.g., preferred cuisine, cooking time, etc.'),
  dietaryRestrictions: z
    .string()
    .describe('The dietary restrictions of the user, e.g., vegetarian, gluten-free, etc.'),
  availableIngredients: z
    .string()
    .describe('The ingredients that are currently available to the user.'),
});
export type SuggestRecipesInput = z.infer<typeof SuggestRecipesInputSchema>;

const SuggestRecipesOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('An array of suggested recipes based on the user input.'),
});
export type SuggestRecipesOutput = z.infer<typeof SuggestRecipesOutputSchema>;

export async function suggestRecipesBasedOnPreferences(
  input: SuggestRecipesInput
): Promise<SuggestRecipesOutput> {
  return suggestRecipesBasedOnPreferencesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRecipesBasedOnPreferencesPrompt',
  input: {schema: SuggestRecipesInputSchema},
  output: {schema: SuggestRecipesOutputSchema},
  prompt: `You are a recipe suggestion expert. Given the user's preferences, dietary restrictions, and available ingredients, suggest a list of recipes.

User Preferences: {{{preferences}}}
Dietary Restrictions: {{{dietaryRestrictions}}}
Available Ingredients: {{{availableIngredients}}}

Suggest a list of recipes that match these criteria:
`,
});

const suggestRecipesBasedOnPreferencesFlow = ai.defineFlow(
  {
    name: 'suggestRecipesBasedOnPreferencesFlow',
    inputSchema: SuggestRecipesInputSchema,
    outputSchema: SuggestRecipesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

