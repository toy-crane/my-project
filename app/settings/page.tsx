import { redirect } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { createClient } from '@/lib/supabase/server'

import { updateDisplayName } from './actions'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data?.claims) redirect('/auth/login?next=/settings')

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('email, display_name')
    .eq('id', data.claims.sub)
    .single()
  if (error) throw new Error(error.message)

  return (
    <main className="flex flex-1 items-start justify-center p-6 md:p-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Update how your name appears.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={updateDisplayName}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" type="email" value={profile.email ?? ''} readOnly disabled />
              </Field>
              <Field>
                <FieldLabel htmlFor="display_name">Display name</FieldLabel>
                <Input
                  id="display_name"
                  name="display_name"
                  defaultValue={profile.display_name ?? ''}
                  maxLength={100}
                />
              </Field>
              <Button type="submit">Save</Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
