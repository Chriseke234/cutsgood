import { NextRequest, NextResponse } from 'next/server';
import { generateSmartAssistantResponse, SYSTEM_PROMPT } from '@/lib/ai/assistant';
import { ChatMessage } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const provider = process.env.AI_PROVIDER || 'smart-engine';

    // If Gemini key is supplied and provider is gemini
    if (geminiKey && provider === 'gemini') {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [{ text: `${SYSTEM_PROMPT}\n\nClient inquiry: "${message}"` }],
                },
              ],
            }),
          }
        );

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const replyText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return NextResponse.json({
              reply: {
                id: 'msg-' + Date.now(),
                sender: 'assistant',
                text: replyText.trim(),
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                suggestions: ['Book an Appointment', 'View Full Services', 'Chat on WhatsApp'],
                actionLink: '/book',
                actionText: 'Book Appointment',
                actionType: 'book',
              },
            });
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini API call failed, falling back to smart engine:', geminiErr);
      }
    }

    // Default grounded smart business engine response
    const reply = generateSmartAssistantResponse(message, history || []);
    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error('AI chat endpoint error:', err);
    return NextResponse.json(
      {
        reply: {
          id: 'err-' + Date.now(),
          sender: 'assistant',
          text: 'I apologize for the momentary delay. How can I assist with your haircut choices or booking today?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestions: ['Book an Appointment', 'Explore Services', 'Chat on WhatsApp'],
          actionLink: '/services',
          actionText: 'Explore Services',
          actionType: 'service',
        },
      },
      { status: 200 }
    );
  }
}
