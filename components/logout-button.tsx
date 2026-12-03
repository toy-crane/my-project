'use client'

import { useRouter } from 'next/navigation'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export function LogoutButton() {
  const router = useRouter()

  const logout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    // Re-render server components (the shared header) without the session.
    router.refresh()
  }

  return (
    <Button variant="outline" size="sm" onClick={logout}>
      Sign out
    </Button>
  )
}
