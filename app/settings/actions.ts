'use server'

import { refresh } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/lib/supabase/server'

export async function updateDisplayName(formData: FormData) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data?.claims) redirect('/auth/login?next=/settings')

  const value = formData.get('display_name')
  const displayName = typeof value === 'string' && value.trim() ? value.trim() : null

  const { error } = await supabase
    .from('profiles')
    .update({ display_name: displayName })
    .eq('id', data.claims.sub)
  if (error) throw new Error(error.message)

  refresh()
}
