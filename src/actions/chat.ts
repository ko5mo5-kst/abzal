'use server';

import { processChatMessage, ChatMessageInput } from '@/ai/flows/chat-flow';

export async function sendChatMessage(input: ChatMessageInput) {
  try {
    const result = await processChatMessage(input);
    return { success: true, response: result.response };
  } catch (error) {
    console.error('Error processing chat message:', error);
    return { success: false, error: 'Не удалось получить ответ от ассистента.' };
  }
}
