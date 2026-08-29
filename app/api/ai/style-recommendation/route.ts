import { NextRequest, NextResponse } from 'next/server';
import { computeStyleRecommendation } from '@/lib/ai/styleEngine';
import { StyleQuizAnswers } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body: Partial<StyleQuizAnswers> = await req.json();
    const recommendation = computeStyleRecommendation(body);
    return NextResponse.json({ recommendation });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to compute recommendation' }, { status: 500 });
  }
}
