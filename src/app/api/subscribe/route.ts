import { NextResponse } from 'next/server';
import { subscribeSchema } from '@/lib/subscribe-schema';

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ error: 'Expected application/json.' }, { status: 415 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }
  const parsed = subscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 422 });
  }

  // TODO(storage): save parsed.data.email to the mailing list (with double opt-in) before replying.
  return NextResponse.json({ ok: true });
}
