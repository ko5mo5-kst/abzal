'use server';

import { awardAchievement, AwardAchievementInput } from '@/ai/flows/gamified-achievements';

export async function getAchievementAward(input: AwardAchievementInput) {
    try {
        const result = await awardAchievement(input);
        return { success: true, data: result };
    } catch (error) {
        console.error('Error awarding achievement:', error);
        return { success: false, error: 'Failed to process achievement award.' };
    }
}
