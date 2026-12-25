import { supabase } from '../supabase';

export interface RegistrationInput {
  event: { id: string; title: string };
  userId?: string | null;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
  /** Only after paying: the Stripe checkout that staff can look up. */
  stripeSessionId?: string;
}

export type RegistrationResult = 'ok' | 'already-registered' | 'full';

/**
 * Saves a registration. The database sets the status and amount itself, counts the places and refuses
 * a registration for a full event (see supabase-access-rules.sql).
 *
 * This has to be a plain insert: guests may add a registration but not read any, and an upsert or
 * .select() needs reading rights, so it would be refused.
 */
export async function registerForEvent(input: RegistrationInput): Promise<RegistrationResult> {
  const { error } = await supabase.from('registrations').insert({
    // The same checkout always gives the same id, so reloading the page cannot register twice.
    id: input.stripeSessionId ? `stripe_${input.stripeSessionId}` : `reg_${crypto.randomUUID()}`,
    event_id: input.event.id,
    event_title: input.event.title,
    user_id: input.userId || 'guest',
    user_email: input.email,
    name: input.name,
    email: input.email,
    phone: input.phone || null,
    notes: input.notes || null,
    // Overwritten by the database; sent so that it is also right before the new rules are in place.
    status: input.stripeSessionId ? 'pending' : 'completed',
    stripe_session_id: input.stripeSessionId || null,
  });
  if (!error) return 'ok';
  if (error.code === '23505') return 'already-registered';
  if (error.message?.includes('EVENT_FULL')) return 'full';
  throw error;
}
