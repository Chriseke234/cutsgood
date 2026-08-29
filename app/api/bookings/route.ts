import { NextRequest, NextResponse } from 'next/server';
import { submitAppointment } from '@/lib/supabase';
import { AppointmentBooking } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body: AppointmentBooking = await req.json();
    if (!body.customerName || !body.customerPhone || !body.date || !body.time) {
      return NextResponse.json({ error: 'Missing required booking fields' }, { status: 400 });
    }

    const result = await submitAppointment(body);
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
