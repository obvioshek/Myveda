import { NextResponse } from 'next/server'
import { createClient } from '../../../utils/supabase/server'
import { db } from '@/src/prisma/db'
import { hasDatabase, hasSupabase } from '@/lib/backend'
import { hueOf, initialsOf } from '@/lib/app/labels'

// Only same-site paths are allowed as the post-sign-in destination.
function safeNext(next: string | null) {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/'
}

// A first guess at a new member's name from their email address, which they
// confirm or correct in onboarding: "asha.verma42@…" becomes "Asha Verma".
function nameFromEmail(email: string | undefined) {
  const words = (email?.split('@')[0] ?? '').split(/[._+-]+/).map(w => w.replace(/\d+/g, '')).filter(Boolean)
  const name = words.map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ').slice(0, 60).trim()
  return name.length >= 2 ? name : 'Member'
}

async function freeHandle(name: string) {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 20) || 'member'
  for (let i = 0; i < 50; i++) {
    const h = i ? `${base}${i + 1}` : base
    if (!(await db.orm.public.User.where({ handle: h }).first())) return h
  }
  return `${base}${Date.now().toString(36)}`
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in param, use it as the redirect URL
  const next = safeNext(searchParams.get('next'))

  if (code && hasSupabase()) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const user = data.user
      // Every member gets a profile row the first time they sign in.
      if (user && hasDatabase()) {
        try {
          const existing = await db.orm.public.User.where({ id: user.id }).first()
          if (!existing) {
            const name = nameFromEmail(user.email)
            await db.orm.public.User.create({
              id: user.id,
              name,
              email: user.email ?? null,
              handle: await freeHandle(name),
              initials: initialsOf(name),
              hue: hueOf(name),
              timezone: 'Asia/Kolkata',
              deliveryWindows: [9, 13, 18],
            })
          }
          // new members start with onboarding
          if (!existing?.onboardedAt && next === '/home') {
            return NextResponse.redirect(`${origin}/welcome`)
          }
        } catch (err) {
          console.error('[auth] could not create profile:', err)
        }
      }
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // The link was expired, already used or broken: back to sign-in, which says
  // so and offers a new one.
  return NextResponse.redirect(`${origin}/signin?error=link`)
}
