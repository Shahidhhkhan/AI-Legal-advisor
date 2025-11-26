
'use server';
/**
 * @fileOverview A legal advisor AI agent that answers questions about Indian law.
 *
 * - legalAdvisor - A function that handles the legal query.
 * - LegalAdvisorInput - The input type for the legalAdvisor function.
 * - LegalAdvisorOutput - The return type for the legalAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import en from '@/lib/locales/en.json';
import hi from '@/lib/locales/hi.json';
import kn from '@/lib/locales/kn.json';

const translations = {
  English: en,
  Hindi: hi,
  Kannada: kn,
};

type Language = keyof typeof translations;

const LegalAdvisorInputSchema = z.object({
  question: z.string().describe('The legal question from the user.'),
  language: z.string().describe('The language for the response (e.g., "English", "Hindi").'),
});
export type LegalAdvisorInput = z.infer<typeof LegalAdvisorInputSchema>;

const LegalAdvisorOutputSchema = z.object({
  applicable_laws: z.array(z.string()).describe("The name and number of the applicable law (like IPC, CrPC, or other relevant acts)."),
  legal_actions: z.array(z.string()).describe("Step-by-step legal actions the person should take."),
  how_to_act: z.array(z.string()).describe("How to take those actions (e.g., where to file a complaint, who to contact)."),
  required_documents: z.array(z.string()).describe("Required documents or proof, if any."),
  legal_rights: z.array(z.string()).describe("The person’s legal rights and protections."),
});
export type LegalAdvisorOutput = z.infer<typeof LegalAdvisorOutputSchema>;


export async function legalAdvisor(
  input: LegalAdvisorInput
): Promise<LegalAdvisorOutput> {
  return legalAdvisorFlow(input);
}

const legalAdvisorFlow = ai.defineFlow(
  {
    name: 'legalAdvisorFlow',
    inputSchema: LegalAdvisorInputSchema,
    outputSchema: LegalAdvisorOutputSchema,
  },
  async input => {
    const question = input.question.toLowerCase();
    const lang = (input.language as Language) || 'English';
    const responses = translations[lang].ai_advisor_responses;

    for (const key in responses) {
      if (key !== 'default') {
        const topic = responses[key as keyof typeof responses];
        if (topic.keywords && Array.isArray(topic.keywords)) {
          for (const keyword of topic.keywords) {
            if (question.includes(keyword.toLowerCase())) {
              return {
                applicable_laws: topic.applicable_laws,
                legal_actions: topic.legal_actions,
                how_to_act: topic.how_to_act,
                required_documents: topic.required_documents,
                legal_rights: topic.legal_rights,
              };
            }
          }
        }
      }
    }
    
    // Fallback to a default response if no keywords are matched
    return responses.default;
  }
);
