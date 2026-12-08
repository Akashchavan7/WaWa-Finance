import { NextResponse } from 'next/server';
import { z } from 'zod';
import { enquirySchema, toEnquiryRecord } from '@/lib/enquiry-schema';

const MAX_BODY_BYTES = 10_000;

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ error: 'Expected application/json.' }, { status: 415 });
  }
  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Request too large.' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }

  // Same schema as the client form, so the server never trusts the browser.
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const honeypotHit = parsed.error.issues.some((i) => i.path[0] === 'company');
    if (honeypotHit) return NextResponse.json({ ok: true }); // Quietly drop bot submissions.
    return NextResponse.json({ errors: z.flattenError(parsed.error).fieldErrors }, { status: 422 });
  }

  const record = toEnquiryRecord(parsed.data);

  // ─────────────────────────────────────────────────────────────────────────────
  // TODO(storage): persist `record` (e.g. Postgres table `enquiries`) before replying.
  // TODO(email):   notify the enquiries inbox and send the visitor an acknowledgement
  //                that repeats "funding and returns are not guaranteed".
  // TODO(abuse):   add rate limiting per IP before going live.
  // ─────────────────────────────────────────────────────────────────────────────
  if (process.env.NODE_ENV === 'development') {
    console.info('[enquiry] received (not stored yet):', { role: record.role, at: record.consentAt });
  }

  return NextResponse.json({ ok: true });
}
