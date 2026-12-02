'use server'

import { createClient } from '../utils/supabase/server'
import { redirect } from 'next/navigation'
import { hasSupabase } from '../lib/backend'
import { siteUrl } from '../lib/site'

// What the sign-in form shows after a request: nothing yet, the address a
// link went to, or what to fix. The email comes back on an error, so the
// reader never has to type it twice, and "sentAt" tells the form that a new
// link went out (it restarts the wait before "Send the link again").
export interface SignInState {
  status: 'idle' | 'sent' | 'error'
  email: string
  error: string
  sentAt: number
}

// Loose on purpose: the mail server is the real check. This only catches a
// missing "@" or domain before a request is spent on it.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function signInWithEmail(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get('email') ?? '').trim()
  const failed = (error: string): SignInState => ({ status: 'error', email, error, sentAt: 0 })

  if (!email) return failed('Enter your email address.')
  if (email.length > 254 || !EMAIL.test(email)) {
    return failed('Enter a valid email address, such as name@example.com.')
  }
  if (!hasSupabase()) {
    return failed('Sign-in is not open yet. Reading the chapters needs no account.')
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      // The link comes back to /auth/callback, which starts the session.
      emailRedirectTo: `${siteUrl()}/auth/callback?next=/home`,
    },
  })

  if (error) {
    // The service's own wording is for the logs; the reader gets a plain
    // sentence that says what to do next.
    console.error('[auth] sign-in link not sent:', error.status, error.code, error.message)
    if (error.status === 429 || error.code === 'over_email_send_rate_limit' || /rate limit/i.test(error.message)) {
      return failed('A link was sent to this address a moment ago. Please wait a minute before asking for another.')
    }
    if (error.code === 'email_address_invalid') {
      return failed('This email address cannot receive a sign-in link. Please check it and try again.')
    }
    return failed('The sign-in link could not be sent just now. Please try again in a moment.')
  }

  return { status: 'sent', email, error: '', sentAt: Date.now() }
}

export async function signOut() {
  if (hasSupabase()) {
    const supabase = await createClient()
    await supabase.auth.signOut()
  }
  redirect('/')
}
