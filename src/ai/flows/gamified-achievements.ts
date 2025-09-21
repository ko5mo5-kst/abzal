'use server';

/**
 * @fileOverview Gamified Achievements AI agent.
 *
 * - awardAchievement - A function that awards achievements to students based on their lesson completion and teacher feedback.
 * - AwardAchievementInput - The input type for the awardAchievement function.
 * - AwardAchievementOutput - The return type for the awardAchievement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AwardAchievementInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  lessonCompletionPercentage: z.number().describe('The percentage of lessons completed by the student.'),
  teacherFeedbackScore: z.number().describe('A score (0-100) representing the teacher feedback on the student\'s work.'),
  activityLevel: z.string().describe('Student activity level (low, medium, high)'),
});
export type AwardAchievementInput = z.infer<typeof AwardAchievementInputSchema>;

const AwardAchievementOutputSchema = z.object({
  achievementAwarded: z.boolean().describe('Whether an achievement was awarded to the student.'),
  achievementName: z.string().describe('The name of the achievement awarded, if any.'),
  achievementDescription: z.string().describe('A description of the achievement awarded, if any.'),
  reason: z.string().describe('The reason for awarding or not awarding the achievement.'),
});
export type AwardAchievementOutput = z.infer<typeof AwardAchievementOutputSchema>;

export async function awardAchievement(input: AwardAchievementInput): Promise<AwardAchievementOutput> {
  return awardAchievementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'awardAchievementPrompt',
  input: {schema: AwardAchievementInputSchema},
  output: {schema: AwardAchievementOutputSchema},
  prompt: `You are an assistant that reviews student performance data and awards achievements.

You will use the following information about the student:

Student ID: {{{studentId}}}
Lesson Completion Percentage: {{{lessonCompletionPercentage}}}
Teacher Feedback Score: {{{teacherFeedbackScore}}}
Activity Level: {{{activityLevel}}}

Based on this information, determine whether the student should be awarded an achievement.
Consider these factors:

- A high lesson completion percentage indicates dedication.
- A high teacher feedback score indicates quality of work.
- A high activity level indicates engagement.

If an achievement is awarded, provide a name and description for the achievement.

Examples of achievements:

- "Lesson Master": Awarded for completing a high percentage of lessons.
- "Star Student": Awarded for receiving excellent teacher feedback.
- "Activity Champion": Awarded for maintaining a high level of activity.

Return a JSON object indicating whether an achievement was awarded, and if so, the name and description of the achievement. Also, provide a brief reason for your decision.
`,
});

const awardAchievementFlow = ai.defineFlow(
  {
    name: 'awardAchievementFlow',
    inputSchema: AwardAchievementInputSchema,
    outputSchema: AwardAchievementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
