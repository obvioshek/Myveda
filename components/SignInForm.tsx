'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { peekAsk } from '@/components/learn/ask';
import { signInWithEmail, type SignInState } from '../actions/auth';
import Arrow, { NewTab } from './landing/Arrow';
import Icon from './app/Icon';

// The web inbox of the commonest free mail services, found from the address,
// so the step after "Check your email" is one press instead of a search for
// the right tab or app. Other addresses get no button: guessing a company's
// mail would send the reader somewhere wrong.
const INBOXES: [RegExp, string, string][] = [
  [/@(gmail|googlemail)\.com$/i, 'Gmail', 'https://mail.google.com/mail/u/0/#inbox'],
  [/@(outlook|hotmail|live|msn)\.[a-z.]+$/i, 'Outlook', 'https://outlook.live.com/mail/0/inbox'],
  [/@(yahoo|ymail|rocketmail)\.[a-z.]+$/i, 'Yahoo Mail', 'https://mail.yahoo.com/'],
  [/@(icloud|me|mac)\.com$/i, 'iCloud Mail', 'https://www.icloud.com/mail'],
  [/@(proton\.me|protonmail\.com|pm\.me)$/i, 'Proton Mail', 'https://mail.proton.me/'],
];
const inboxFor = (email: string) => INBOXES.find(([re]) => re.test(email.trim()));

const initialState: SignInState = { status: 'idle', email: '', error: '', sentAt: 0 };

// The mail service sends one link a minute to an address, so "Send the link
// again" waits that long after each link.
const RESEND_WAIT = 60;

// Sign-in by email link, in two steps on one page: the address, then "check
// your email" with the address shown, a way to correct it, and a resend.
export default function SignInForm({ notice }: { notice?: string }) {
  // "sentAt" is stamped with this device's clock, so the wait below counts
  // from the moment the reader saw the confirmation, whatever the server's time.
  const [state, formAction, pending] = useActionState(async (prev: SignInState, data: FormData) => {
    const next = await signInWithEmail(prev, data);
    return next.status === 'sent' ? { ...next, sentAt: Date.now() } : next;
  }, initialState);
  // The link the reader chose to replace with another address.
  const [dismissed, setDismissed] = useState(0);
  const [now, setNow] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  // A reader who pressed "Ask the community about this" or "Discuss" on the
  // learning site came here to ask about one concept; the page says which, so
  // the detour through sign-in keeps its point.
  const [asking, setAsking] = useState('');
  useEffect(() => {
    const t = setTimeout(() => setAsking(peekAsk()?.concept ?? ''), 0);
    return () => clearTimeout(t);
  }, []);

  const sent = state.status === 'sent' && state.sentAt !== dismissed;
  const wait = sent ? Math.min(RESEND_WAIT, Math.max(0, RESEND_WAIT - Math.floor((now - state.sentAt) / 1000))) : 0;

  // A clock for the wait, running only while the confirmation shows.
  useEffect(() => {
    if (!sent) return;
    const tick = () => setNow(Date.now());
    const t = setInterval(tick, 1000);
    const first = setTimeout(tick, 0);
    return () => { clearInterval(t); clearTimeout(first); };
  }, [sent, state.sentAt]);

  // Focus follows the step: the confirmation's heading once a link is sent,
  // the field when there is something to correct in it.
  useEffect(() => {
    if (sent) heading.current?.focus();
  }, [sent, state.sentAt]);
  useEffect(() => {
    if (state.status === 'error') input.current?.focus();
  }, [state]);

  if (sent) {
    const inbox = inboxFor(state.email);
    return (
      <div className="si-step" aria-live="polite">
        <span className="si-icon" aria-hidden="true"><Icon name="mail" size={22} /></span>
        <h1 ref={heading} tabIndex={-1}>Check your email</h1>
        <p className="si-lede">
          We have sent a sign-in link to <b className="si-addr">{state.email}</b>. Open the link on this device to finish signing in.
        </p>
        <ul className="si-notes">
          <li>The link works once and expires after a short time.</li>
          <li>If it has not arrived within a few minutes, look in your spam or promotions folder.</li>
        </ul>
        <div className="si-actions">
          {inbox && (
            <a className="btn btn-primary si-wide" href={inbox[2]} target="_blank" rel="noopener noreferrer">
              <span>Open {inbox[1]}</span><NewTab />
            </a>
          )}
          <form action={formAction}>
            <input type="hidden" name="email" value={state.email} />
            <button className="btn btn-secondary si-wide" type="submit" disabled={pending || wait > 0}>
              {pending ? 'Sending…' : wait > 0 ? `Send the link again in ${wait}s` : 'Send the link again'}
            </button>
          </form>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => { setDismissed(state.sentAt); requestAnimationFrame(() => input.current?.focus()); }}
          >
            Use a different email address
          </button>
        </div>
      </div>
    );
  }

  const error = state.status === 'error' ? state.error : '';

  return (
    <div className="si-step">
      <h1>Sign in to Veda Verse</h1>
      <p className="si-lede">Enter your email address and we will send you a secure sign-in link. There is no password to create or remember.</p>
      {asking && !notice && !error && <p className="si-notice">Once you’re in, your question about <b>{asking}</b> opens ready to write.</p>}
      {notice && !error && <p className="si-notice" role="status">{notice}</p>}
      <form action={formAction} noValidate className="si-form" aria-busy={pending || undefined}>
        <label className="si-label" htmlFor="signinMail">Email address</label>
        <input
          ref={input}
          id="signinMail"
          className="input si-input"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="name@example.com"
          defaultValue={state.email}
          required
          readOnly={pending}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'signinErr' : undefined}
        />
        {error && <p id="signinErr" className="si-error" role="alert">{error}</p>}
        <button className="btn btn-primary si-wide si-submit" type="submit" disabled={pending}>
          <span>{pending ? 'Sending the link…' : 'Continue with email'}</span>
          {!pending && <Arrow />}
        </button>
      </form>
      <p className="si-fine">New to Veda Verse? The same link creates your account.</p>
    </div>
  );
}
