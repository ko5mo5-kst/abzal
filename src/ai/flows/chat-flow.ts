'use server';

/**
 * @fileOverview This file defines a Genkit flow for an AI chat assistant.
 *
 * - processChatMessage - A function that takes a chat message and returns an AI-generated response.
 * - ChatMessageInput - The input type for the processChatMessage function.
 * - ChatMessageOutput - The output type for the processChatMessage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatMessageInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  message: z.string().describe('The message from the student.'),
});
export type ChatMessageInput = z.infer<typeof ChatMessageInputSchema>;

const ChatMessageOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the student.'),
});
export type ChatMessageOutput = z.infer<typeof ChatMessageOutputSchema>;

export async function processChatMessage(input: ChatMessageInput): Promise<ChatMessageOutput> {
  return chatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatPrompt',
  input: { schema: ChatMessageInputSchema },
  output: { schema: ChatMessageOutputSchema },
  prompt: `You are an AI assistant for "AbzalSchool", an English language school. You are acting as a helpful teaching assistant. The student you are talking to is named {{{studentName}}}.

Your role is to be friendly, encouraging, and helpful. You should assist with questions about English, assignments, and provide support.

Student's message: "{{{message}}}"

If the student greets you, greet them back by name and offer help. For example, if they say "Привет", you can respond with "Здравствуй, {{{studentName}}}. У тебя что-то не получается? Я могу помочь."

Keep your responses concise and in Russian.`,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatMessageInputSchema,
    outputSchema: ChatMessageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
