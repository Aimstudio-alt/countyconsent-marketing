'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@supabase/supabase-js'
import { Brand } from '@/components/Brand'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const GOVERNING_BODIES = ['England Golf', 'Scotland Golf', 'Wales Golf', 'Golf Ireland']
const PLANS = ['monthly', 'annual', 'pilot']

type County = {
  id: string
  county_union_name: string
  governing_body: string
  secretary_name: string
  email: string
  phone: string
  plan: string
  subscription_status: string
  is_complimentary: boolean
  created_at: string
  last_login: string | null
}

type FreeAccountResult = {
  orgName: string
  adminName: string
  email: string
  accountType: string
  governingBody: string
  resetEmailSent: boolean
}

type AuthState = 'loading' | 'unauthenticated' | 'unauthorized' | 'authorized'

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-ink text-on-ink border-ink',
  trialing: 'bg-warm text-ink border-line-strong',
  pilot: 'bg-warm-deep text-ink border-line-strong',
  pending_payment: 'bg-warning-bg text-warning border-warning-line',
  suspended: 'bg-warm text-muted border-line',
  cancelled: 'bg-danger-bg text-danger border-danger-line',
}

function fmt(dateStr: string | null) {
  if (!dateStr) return 'Not set'
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AdminPage() {
  const [authState, setAuthState] = useState<AuthState>('loading')
  const [token, setToken] = useState<string | null>(null)
  const [counties, setCounties] = useState<County[]>([])
  const [search, setSearch] = useState('')
  const [dataLoading, setDataLoading] = useState(false)

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)

  // Create modal
  const [showCreate, setShowCreate] = useState(false)
  const [createForm, setCreateForm] = useState({
    countyUnionName: '', governingBody: '', secretaryName: '',
    email: '', phone: '', plan: 'pilot', password: '',
  })
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState('')

  // Free account modal
  const [showFreeAccount, setShowFreeAccount] = useState(false)
  const [freeForm, setFreeForm] = useState({
    orgName: '', adminName: '', email: '', accountType: 'county_union', governingBody: '',
  })
  const [creatingFree, setCreatingFree] = useState(false)
  const [freeError, setFreeError] = useState('')
  const [freeSuccess, setFreeSuccess] = useState<FreeAccountResult | null>(null)

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState<County | null>(null)
  const [deleting, setDeleting] = useState(false)

  const fetchCounties = useCallback(async (accessToken: string) => {
    setDataLoading(true)
    try {
      const res = await fetch('/api/admin/counties', {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      if (res.status === 401) { setAuthState('unauthorized'); return }
      const data = await res.json()
      setCounties(data.counties || [])
      setAuthState('authorized')
    } finally {
      setDataLoading(false)
    }
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.access_token) {
        setToken(session.access_token)
        fetchCounties(session.access_token)
      } else {
        setAuthState('unauthenticated')
      }
    })
  }, [fetchCounties])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    setLoggingIn(true)
    const { data, error } = await supabase.auth.signInWithPassword({ email: loginEmail, password: loginPassword })
    setLoggingIn(false)
    if (error) { setLoginError(error.message); return }
    const accessToken = data.session?.access_token
    if (accessToken) { setToken(accessToken); fetchCounties(accessToken) }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setAuthState('unauthenticated')
    setToken(null)
    setCounties([])
  }

  const handleSuspend = async (county: County) => {
    const newStatus = county.subscription_status === 'suspended' ? 'active' : 'suspended'
    await fetch(`/api/admin/counties/${county.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ subscription_status: newStatus }),
    })
    setCounties(prev => prev.map(c => c.id === county.id ? { ...c, subscription_status: newStatus } : c))
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    await fetch(`/api/admin/counties/${deleteTarget.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    setCounties(prev => prev.filter(c => c.id !== deleteTarget.id))
    setDeleteTarget(null)
    setDeleting(false)
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreateError('')
    setCreating(true)
    const res = await fetch('/api/admin/counties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(createForm),
    })
    const data = await res.json()
    setCreating(false)
    if (!res.ok) { setCreateError(data.error || 'Failed to create account.'); return }
    setShowCreate(false)
    setCreateForm({ countyUnionName: '', governingBody: '', secretaryName: '', email: '', phone: '', plan: 'pilot', password: '' })
    if (token) fetchCounties(token)
  }

  const handleCreateFree = async (e: React.FormEvent) => {
    e.preventDefault()
    setFreeError('')
    setCreatingFree(true)
    const res = await fetch('/api/admin/create-free-account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(freeForm),
    })
    const data = await res.json()
    setCreatingFree(false)
    if (!res.ok) { setFreeError(data.error || 'Failed to create account.'); return }
    setFreeSuccess(data.account)
    if (token) fetchCounties(token)
  }

  const closeFreeModal = () => {
    setShowFreeAccount(false)
    setFreeSuccess(null)
    setFreeError('')
    setFreeForm({ orgName: '', adminName: '', email: '', accountType: 'county_union', governingBody: '' })
  }

  const filtered = counties.filter(c =>
    [c.county_union_name, c.governing_body, c.secretary_name, c.email].some(
      v => v.toLowerCase().includes(search.toLowerCase())
    )
  )

  const stats = {
    total: counties.length,
    active: counties.filter(c => ['active', 'trialing', 'pilot'].includes(c.subscription_status)).length,
    pending: counties.filter(c => c.subscription_status === 'pending_payment').length,
    suspended: counties.filter(c => ['suspended', 'cancelled'].includes(c.subscription_status)).length,
  }

  // ── LOADING ──────────────────────────────────────────────
  if (authState === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-warm">
        <div className="w-8 h-8 border-2 border-line-strong border-t-ink rounded-full animate-spin" />
      </div>
    )
  }

  // ── LOGIN ─────────────────────────────────────────────────
  if (authState === 'unauthenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 bg-warm">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <img src="/logo.png" alt="CountyConsent" width={48} height={48} className="w-12 h-12 rounded-xl mx-auto mb-4 block" />
            <h1 className="text-2xl font-semibold tracking-tight text-text">Admin Login</h1>
            <p className="text-sm text-muted mt-1">CountyConsent super admin</p>
          </div>
          <form onSubmit={handleLogin} className="card rounded-2xl p-6 sm:p-8 space-y-4">
            {loginError && <div className="rounded-lg p-3 text-sm text-danger bg-danger-bg border border-danger-line">{loginError}</div>}
            <div>
              <label className="label">Email</label>
              <input type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                className="input" />
            </div>
            <div>
              <label className="label">Password</label>
              <input type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                className="input" />
            </div>
            <button type="submit" disabled={loggingIn}
              className="btn btn-primary w-full">
              {loggingIn ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  // ── UNAUTHORIZED ──────────────────────────────────────────
  if (authState === 'unauthorized') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 bg-warm">
        <div className="text-center">
          <p className="text-2xl font-semibold tracking-tight text-text mb-2">Access denied</p>
          <p className="text-muted text-sm mb-6">Your account does not have super admin access.</p>
          <button onClick={handleLogout} className="link inline-flex items-center min-h-[44px] text-sm font-semibold underline">
            Sign out
          </button>
        </div>
      </div>
    )
  }

  // ── DASHBOARD ─────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-warm">

      {/* Header */}
      <header className="bg-white border-b border-line sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Brand size={32} textClassName="text-base hidden sm:inline" />
            <span className="pill whitespace-nowrap">
              Super Admin
            </span>
          </div>
          <button onClick={handleLogout}
            className="btn btn-ghost flex-shrink-0">
            Sign out
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total accounts', value: stats.total },
            { label: 'Active / trialing', value: stats.active },
            { label: 'Pending payment', value: stats.pending },
            { label: 'Suspended / cancelled', value: stats.suspended },
          ].map(({ label, value }) => (
            <div key={label} className="card p-4 sm:p-5">
              <p className="font-display text-3xl font-semibold tabular-nums text-text">{value}</p>
              <p className="text-xs text-muted mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="search"
            placeholder="Search by name, email or governing body…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input flex-1 sm:w-auto"
          />
          <button onClick={() => setShowFreeAccount(true)}
            className="btn btn-secondary">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create free account
          </button>
          <button onClick={() => setShowCreate(true)}
            className="btn btn-primary">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create account
          </button>
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          {dataLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-6 h-6 border-2 border-line border-t-ink rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-muted text-sm">
              {search ? 'No accounts match your search.' : 'No county accounts yet.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line bg-warm">
                    {['County', 'Governing body', 'Secretary', 'Email', 'Plan', 'Status', 'Signed up', 'Last login', ''].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-muted px-5 py-3.5 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filtered.map(county => (
                    <tr key={county.id} className="hover:bg-warm transition-colors">
                      <td className="px-5 py-4 font-semibold text-text whitespace-nowrap">{county.county_union_name}</td>
                      <td className="px-5 py-4 text-body whitespace-nowrap">{county.governing_body}</td>
                      <td className="px-5 py-4 text-body whitespace-nowrap">{county.secretary_name}</td>
                      <td className="px-5 py-4 text-body">{county.email}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className="capitalize text-body font-medium">{county.plan}</span>
                          {county.is_complimentary && (
                            <span className="pill py-0.5 px-2">
                              Free
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLES[county.subscription_status] || 'bg-warm text-muted border-line'}`}>
                          {county.subscription_status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-muted whitespace-nowrap">{fmt(county.created_at)}</td>
                      <td className="px-5 py-4 text-muted whitespace-nowrap">{fmt(county.last_login)}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleSuspend(county)}
                            className="min-h-[36px] text-xs font-semibold px-3 py-1.5 rounded-lg border border-line-strong text-ink bg-white transition-colors hover:bg-warm">
                            {county.subscription_status === 'suspended' ? 'Reactivate' : 'Suspend'}
                          </button>
                          <button
                            onClick={() => setDeleteTarget(county)}
                            className="min-h-[36px] text-xs font-semibold px-3 py-1.5 rounded-lg border border-danger-line text-danger bg-white transition-colors hover:bg-danger-bg">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create free account modal */}
      {showFreeAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/50">
          <div className="bg-white rounded-2xl shadow-pop w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-5 sm:p-6 border-b border-line flex items-center justify-between gap-4">
              <div>
                <h2 className="font-semibold tracking-tight text-text text-lg">Create free account</h2>
                <p className="text-xs text-muted mt-0.5">Complimentary access, no payment required</p>
              </div>
              <button onClick={closeFreeModal} className="-mr-2 w-11 h-11 inline-flex items-center justify-center rounded-lg text-muted hover:text-ink hover:bg-warm transition-colors flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {freeSuccess ? (
              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-warm border border-line">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-ink">
                    <svg className="w-4 h-4 text-on-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm">Account created successfully</p>
                    <p className="text-xs text-muted mt-0.5">
                      {freeSuccess.resetEmailSent
                        ? 'A password setup email has been sent to the user.'
                        : 'Account created, but the password reset email could not be sent automatically.'}
                    </p>
                  </div>
                </div>
                <div className="rounded-xl border border-line divide-y divide-line text-sm">
                  {[
                    { label: 'Organisation', value: freeSuccess.orgName },
                    { label: 'Admin name', value: freeSuccess.adminName },
                    { label: 'Email', value: freeSuccess.email },
                    { label: 'Account type', value: freeSuccess.accountType === 'county_union' ? 'County Union' : 'Golf Club' },
                    { label: 'Governing body', value: freeSuccess.governingBody },
                    { label: 'Plan', value: 'Complimentary (free)' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between px-4 py-3 gap-4">
                      <span className="text-muted font-medium flex-shrink-0">{label}</span>
                      <span className="text-text font-semibold text-right min-w-0 break-words">{value}</span>
                    </div>
                  ))}
                </div>
                <button onClick={closeFreeModal}
                  className="btn btn-primary w-full">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateFree} className="p-5 sm:p-6 space-y-4">
                {freeError && <div className="rounded-lg p-3 text-sm text-danger bg-danger-bg border border-danger-line">{freeError}</div>}
                <div>
                  <label className="label">Organisation name</label>
                  <input type="text" required placeholder="e.g. Westshire County Golf Union"
                    value={freeForm.orgName}
                    onChange={e => setFreeForm(prev => ({ ...prev, orgName: e.target.value }))}
                    className="input" />
                </div>
                <div>
                  <label className="label">Admin name</label>
                  <input type="text" required placeholder="e.g. Jane Smith"
                    value={freeForm.adminName}
                    onChange={e => setFreeForm(prev => ({ ...prev, adminName: e.target.value }))}
                    className="input" />
                </div>
                <div>
                  <label className="label">Email address</label>
                  <input type="email" required placeholder="jane@example.com"
                    value={freeForm.email}
                    onChange={e => setFreeForm(prev => ({ ...prev, email: e.target.value }))}
                    className="input" />
                </div>
                <div>
                  <label className="label">Account type</label>
                  <select required value={freeForm.accountType}
                    onChange={e => setFreeForm(prev => ({ ...prev, accountType: e.target.value }))}
                    className="input">
                    <option value="county_union">County Union</option>
                    <option value="golf_club">Golf Club</option>
                  </select>
                </div>
                <div>
                  <label className="label">Governing body</label>
                  <select required value={freeForm.governingBody}
                    onChange={e => setFreeForm(prev => ({ ...prev, governingBody: e.target.value }))}
                    className="input">
                    <option value="">Select governing body</option>
                    {GOVERNING_BODIES.map(gb => <option key={gb} value={gb}>{gb}</option>)}
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={closeFreeModal}
                    className="btn btn-secondary flex-1">
                    Cancel
                  </button>
                  <button type="submit" disabled={creatingFree}
                    className="btn btn-primary flex-1">
                    {creatingFree ? 'Creating…' : 'Create free account'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Create county modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/50">
          <div className="bg-white rounded-2xl shadow-pop w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-5 sm:p-6 border-b border-line flex items-center justify-between gap-4">
              <h2 className="font-semibold tracking-tight text-text text-lg">Create county account</h2>
              <button onClick={() => setShowCreate(false)} className="-mr-2 w-11 h-11 inline-flex items-center justify-center rounded-lg text-muted hover:text-ink hover:bg-warm transition-colors flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-5 sm:p-6 space-y-4">
              {createError && <div className="rounded-lg p-3 text-sm text-danger bg-danger-bg border border-danger-line">{createError}</div>}
              {[
                { label: 'County union name', name: 'countyUnionName', type: 'text', placeholder: 'e.g. Westshire County Golf Union' },
                { label: 'Secretary full name', name: 'secretaryName', type: 'text', placeholder: 'e.g. Jane Smith' },
                { label: 'Email address', name: 'email', type: 'email', placeholder: 'jane@mycountyunion.org' },
                { label: 'Phone number', name: 'phone', type: 'tel', placeholder: '07700 900000' },
                { label: 'Password', name: 'password', type: 'password', placeholder: 'Min. 10 characters' },
              ].map(({ label, name, type, placeholder }) => (
                <div key={name}>
                  <label className="label">{label}</label>
                  <input type={type} required placeholder={placeholder} minLength={name === 'password' ? 10 : undefined}
                    value={createForm[name as keyof typeof createForm]}
                    onChange={e => setCreateForm(prev => ({ ...prev, [name]: e.target.value }))}
                    className="input" />
                </div>
              ))}
              <div>
                <label className="label">Governing body</label>
                <select required value={createForm.governingBody}
                  onChange={e => setCreateForm(prev => ({ ...prev, governingBody: e.target.value }))}
                  className="input">
                  <option value="">Select governing body</option>
                  {GOVERNING_BODIES.map(gb => <option key={gb} value={gb}>{gb}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Plan</label>
                <select value={createForm.plan}
                  onChange={e => setCreateForm(prev => ({ ...prev, plan: e.target.value }))}
                  className="input">
                  {PLANS.map(p => <option key={p} value={p} className="capitalize">{p}</option>)}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowCreate(false)}
                  className="btn btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" disabled={creating}
                  className="btn btn-primary flex-1">
                  {creating ? 'Creating…' : 'Create account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/50">
          <div className="bg-white rounded-2xl shadow-pop w-full max-w-sm p-6 sm:p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-danger-bg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="font-semibold tracking-tight text-text text-lg mb-2">Delete account?</h3>
            <p className="text-muted text-sm mb-6">
              This will permanently delete <strong>{deleteTarget.county_union_name}</strong> and remove their Supabase Auth user. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)}
                className="btn btn-secondary flex-1">
                Cancel
              </button>
              <button onClick={handleDelete} disabled={deleting}
                className="btn flex-1 bg-danger border-danger text-white hover:opacity-90">
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
