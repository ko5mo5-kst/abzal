'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-driven feedback on student assignments in Russian.
 *
 * - assignmentFeedback - A function that takes an assignment as input and returns AI-generated feedback.
 * - AssignmentFeedbackInput - The input type for the assignmentFeedback function.
 * - AssignmentFeedbackOutput - The output type for the assignmentFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssignmentFeedbackInputSchema = z.object({
  assignmentText: z.string().describe('The text of the student assignment in Russian.'),
  courseName: z.string().describe('The name of the course the assignment is for.'),
  assignmentInstructions: z.string().describe('The original instructions provided to the student for the assignment.'),
});
export type AssignmentFeedbackInput = z.infer<typeof AssignmentFeedbackInputSchema>;

const AssignmentFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI-generated feedback on the assignment in Russian.'),
});
export type AssignmentFeedbackOutput = z.infer<typeof AssignmentFeedbackOutputSchema>;

export async function assignmentFeedback(input: AssignmentFeedbackInput): Promise<AssignmentFeedbackOutput> {
  return assignmentFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assignmentFeedbackPrompt',
  input: {schema: AssignmentFeedbackInputSchema},
  output: {schema: AssignmentFeedbackOutputSchema},
  prompt: `You are an AI assistant providing feedback on student assignments in Russian. 

  Course Name: {{{courseName}}}
  Assignment Instructions: {{{assignmentInstructions}}}
  Student Assignment: {{{assignmentText}}}

  Provide detailed and constructive feedback in Russian to help the student improve their understanding and performance. Focus on areas such as grammar, clarity, content accuracy, and how well the student followed the original assignment instructions. Be encouraging and supportive in your feedback.`, 
});

const assignmentFeedbackFlow = ai.defineFlow(
  {
    name: 'assignmentFeedbackFlow',
    inputSchema: AssignmentFeedbackInputSchema,
    outputSchema: AssignmentFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
