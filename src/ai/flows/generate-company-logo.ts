'use server';

/**
 * @fileOverview Generates a company logo based on a text description.
 *
 * - generateCompanyLogo - A function that generates a company logo.
 * - GenerateCompanyLogoInput - The input type for the generateCompanyLogo function.
 * - GenerateCompanyLogoOutput - The return type for the generateCompanyLogo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCompanyLogoInputSchema = z.object({
  companyName: z.string().describe('The name of the company.'),
  logoDescription: z.string().describe('The description of the logo to generate.'),
});
export type GenerateCompanyLogoInput = z.infer<typeof GenerateCompanyLogoInputSchema>;

const GenerateCompanyLogoOutputSchema = z.object({
  logoDataUri: z.string().describe('The generated logo as a data URI.'),
});
export type GenerateCompanyLogoOutput = z.infer<typeof GenerateCompanyLogoOutputSchema>;

export async function generateCompanyLogo(input: GenerateCompanyLogoInput): Promise<GenerateCompanyLogoOutput> {
  return generateCompanyLogoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCompanyLogoPrompt',
  input: {schema: GenerateCompanyLogoInputSchema},
  output: {schema: GenerateCompanyLogoOutputSchema},
  prompt: `Generate a logo for the company "{{{companyName}}}" based on the following description: {{{logoDescription}}}.`,
});

const generateCompanyLogoFlow = ai.defineFlow(
  {
    name: 'generateCompanyLogoFlow',
    inputSchema: GenerateCompanyLogoInputSchema,
    outputSchema: GenerateCompanyLogoOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.logoDescription,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    return {
      logoDataUri: media.url,
    };
  }
);
