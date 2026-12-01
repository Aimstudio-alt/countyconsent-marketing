// Stripe webhook handlers that are worth testing on their own. Kept free of
// "@/..." imports so `node --test` can run them directly.

type CountiesClient = {
  from(table: 'counties'): {
    update(values: { subscription_status: string }): {
      eq(col: string, val: string): {
        eq(col: string, val: string): PromiseLike<{ error: { message: string } | null }>
      }
    }
  }
}

type ExpiredSession = { metadata?: Record<string, string> | null }

/**
 * checkout.session.expired: the person started paying for a sign-up and
 * never finished. Marks their county 'abandoned' — but only while it is
 * still 'pending_payment', so a county that has since paid (or been
 * activated by hand) is never downgraded. Sessions without our metadata
 * belong to another product on the shared Stripe account and are ignored.
 */
export async function markCheckoutAbandoned(
  supabase: CountiesClient,
  session: ExpiredSession,
): Promise<'marked' | 'ignored' | 'error'> {
  const supabaseUserId = session.metadata?.supabase_user_id
  if (!supabaseUserId) return 'ignored'
  const { error } = await supabase
    .from('counties')
    .update({ subscription_status: 'abandoned' })
    .eq('supabase_user_id', supabaseUserId)
    .eq('subscription_status', 'pending_payment')
  if (error) {
    console.error('[webhook] mark abandoned failed:', error.message)
    return 'error'
  }
  return 'marked'
}
