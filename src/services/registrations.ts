import { addDoc, collection, db, serverTimestamp } from '../firebase';

export interface RegistrationForm {
  name: string;
  email: string;
  phone: string;
  notes: string;
}

/** Why a registration did not go through. Each one has its own text in pagesMisc.eventReg.errors.* */
export type RegistrationError = 'full' | 'payment' | 'invalid' | 'failed';

function toRegistrationError(message: string): RegistrationError {
  if (message.includes('EVENT_FULL')) return 'full';
  if (message.includes('PAYMENT_')) return 'payment';
  if (message.includes('INVALID_REGISTRATION') || message.includes('MISSING_FIELDS')) return 'invalid';
  return 'failed';
}

/** True once the day of the event is over. */
export const isPastEvent = (event: any) => new Date(event.date).getTime() < new Date().setHours(0, 0, 0, 0);

/** True when every seat is taken (a capacity of 0 means there is no limit). */
export const isFullEvent = (event: any) => event.capacity > 0 && (event.registeredCount || 0) >= event.capacity;

/**
 * Registers a visitor (signed in or not) for an event. Free events are saved straight away; the database
 * counts the seats (see supabase-registrations-membership.sql). Paid events continue on Stripe's page.
 * Returns null on success, or the reason it failed.
 */
export async function registerForEvent(event: any, form: RegistrationForm, userId?: string): Promise<RegistrationError | null> {
  try {
    if (event.price > 0) {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId: event.id, userId, ...form }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) return toRegistrationError(String(data.error || ''));
      window.location.href = data.url;
      return null;
    }

    // A plain insert: visitors may add a registration, but not read or change one
    await addDoc(collection(db, 'registrations'), {
      eventId: event.id,
      eventTitle: event.title,
      userId: userId || 'guest',
      userEmail: form.email.trim(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      status: 'completed',
      amount: 0,
      createdAt: serverTimestamp(),
    });
    return null;
  } catch (err: any) {
    console.error('Registration failed:', err);
    return toRegistrationError(String(err?.message || ''));
  }
}

/** Asks the server whether Stripe really received the payment. Returns the event id of the saved ticket, or null. */
export async function confirmTicket(sessionId: string): Promise<string | null> {
  try {
    const res = await fetch('/api/confirm-ticket', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId }),
    });
    return res.ok ? (await res.json()).eventId : null;
  } catch (err) {
    console.error('Ticket confirmation failed:', err);
    return null;
  }
}
