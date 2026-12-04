import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export type OrderTracking = { company: string; number: number; device: string; stage: 'open' | 'progress' | 'done' | 'closed'; status: string; createdAt: string; updatedAt: string; completedAt: string | null };

export const createTrackingLink = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(value => z.object({ orderId: z.string().uuid() }).parse(value))
  .handler(async ({ data, context }) => {
    const result = await context.supabase.rpc('create_order_tracking_link', { _order_id: data.orderId });
    if (result.error) throw new Error(result.error.message);
    return result.data as string;
  });

export const publicTracking = createServerFn({ method: 'POST' })
  .inputValidator(value => z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) }).parse(value))
  .handler(async ({ data }) => {
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
    const url = process.env['SUPABASE_URL'];
    if (!key || !url) throw new Error('Acompanhamento indisponível');
    const client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      } },
    });
    const result = await client.rpc('read_order_tracking', { _token: data.token });
    if (result.error) throw new Error('Acompanhamento indisponível');
    return result.data as OrderTracking;
  });
