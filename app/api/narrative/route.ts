import { GoogleGenAI } from '@google/genai'
import { SYSTEM_PROMPT, buildUserMessage } from '@/lib/openai'
import { getChapterReference } from '@/lib/narrative-reference'
import { GameState } from '@/types/game'

export async function POST(req: Request) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    
    const { state, playerChoice, messageHistory } = await req.json() as {
      state: GameState
      playerChoice: string
      messageHistory: { role: 'user' | 'assistant'; content: string }[]
    }

    // Map existing message history to Gemini format
    const geminiMessages = messageHistory.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }))

    // Add current choice
    geminiMessages.push({
      role: 'user',
      parts: [{ text: buildUserMessage(state, playerChoice) }]
    })

    let attempt = 0;
    const maxAttempts = 3;
    let stream;
    
    while (attempt < maxAttempts) {
      try {
        stream = await ai.models.generateContentStream({
          model: 'gemini-2.5-flash',
          contents: geminiMessages,
          config: {
            systemInstruction: SYSTEM_PROMPT + '\n\nCHAPTER REFERENCE:\n' + getChapterReference(state.chapter, state),
            responseMimeType: 'application/json'
          }
        });
        break; // Success
      } catch (e: any) {
        attempt++;
        if (e.status === 429 && attempt < maxAttempts) {
          console.warn(`Rate limit hit (429). Retrying in ${Math.pow(2, attempt)}s...`);
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        } else {
          throw e; // Rethrow if it's not a 429 or we're out of retries
        }
      }
    }
    
    if (!stream) {
      throw new Error("Failed to generate content after retries");
    }

    return new Response(
      new ReadableStream({
        async start(controller) {
          for await (const chunk of stream) {
            if (chunk.text) {
              controller.enqueue(new TextEncoder().encode(chunk.text))
            }
          }
          controller.close()
        }
      }),
      { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    )
  } catch (error) {
    console.error('Error in narrative generation:', error)
    return new Response(JSON.stringify({ error: 'Failed to generate narrative' }), { status: 500, headers: { 'Content-Type': 'application/json' } })
  }
}
