import { z } from 'zod';

export const subscribeSchema = z.object({
  email: z.string().trim().max(120).pipe(z.email()),
});
