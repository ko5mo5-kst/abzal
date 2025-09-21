'use server';

import { assignmentFeedback, AssignmentFeedbackInput } from '@/ai/flows/assignment-feedback';

export async function getAssignmentFeedback(input: AssignmentFeedbackInput) {
  try {
    const result = await assignmentFeedback(input);
    return { success: true, feedback: result.feedback };
  } catch (error) {
    console.error('Error getting assignment feedback:', error);
    return { success: false, error: 'Failed to get feedback. Please try again.' };
  }
}
