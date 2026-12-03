"use client";

import { useState } from "react";
import Link from "next/link";
import { Brand } from "@/components/Brand";

// ── Types ─────────────────────────────────────────────────────────────────────

type Golfer = {
  id: number;
  first_name: string;
  last_name: string;
  dob: string;
  parent_email: string;
  flagged_own_email: boolean;
  medical: string | null;
  emergency_contact: string;
  gp: string;
};

// ── Demo data ─────────────────────────────────────────────────────────────────

const BASE_GOLFERS: Golfer[] = [
  {
    id: 1, first_name: "Freya", last_name: "Ahmed", dob: "14 Feb 2011",
    parent_email: "s.ahmed@email.com", flagged_own_email: false, medical: null,
    emergency_contact: "Sadia Ahmed · 07700 900112", gp: "Dr R. Nkomo · Ashgrove Surgery · 0121 496 0132",
  },
  {
    id: 2, first_name: "Oscar", last_name: "Whitfield", dob: "03 Sep 2010",
    parent_email: "oscarwhitfield10@email.com", flagged_own_email: true,
    medical: "Type 1 diabetes. Carries an insulin pen at all times. Check blood glucose before and after play.",
    emergency_contact: "Denise Whitfield · 07700 900221", gp: "Dr L. Farooqi · Millbrook Health Centre · 0161 496 0187",
  },
  {
    id: 3, first_name: "Ruby", last_name: "Sinclair", dob: "21 Jun 2012",
    parent_email: "m.sinclair@email.com", flagged_own_email: false, medical: null,
    emergency_contact: "Priya Sinclair · 07700 900334", gp: "Dr S. Baxter · Riverside Medical Practice · 0191 498 0123",
  },
  {
    id: 4, first_name: "Harvey", last_name: "Nolan", dob: "09 Nov 2011",
    parent_email: "d.nolan@email.com", flagged_own_email: false, medical: null,
    emergency_contact: "David Nolan · 07700 900447", gp: "Dr E. Whitmore · Northgate Surgery · 0191 498 0456",
  },
];

const ORG_NAME = "Ashgrove Golf Club";
const TRIP_NAME = "Coastview Junior Open";
const TRIP_VENUE = "Coastview Golf Club";

const SCREENS = [
  { id: 1, label: "Golfers" },
  { id: 2, label: "Contact Details" },
  { id: 3, label: "Send Consent" },
  { id: 4, label: "Parent Consent" },
  { id: 5, label: "Golfer Record" },
  { id: 6, label: "Trips" },
  { id: 7, label: "Medical Summary" },
];

function hintFor(screen: number, imported: boolean, tripCreated: boolean): string {
  const hints: Record<number, string> = {
    1: imported
      ? 'Step 1 of 7: Register built. Click "Next: Contact Details" to continue.'
      : 'Step 1 of 7: Click "Import membership list" to add golfers to the register.',
    2: 'Step 2 of 7: Confirm each parent/guardian email.',
    3: 'Step 3 of 7: Send to one parent, or to everyone confirmed at once.',
    4: 'Step 4 of 7: Click "Simulate parent submitting" to complete the form.',
    5: 'Step 5 of 7: This is the golfer record.',
    6: 'Step 6 of 7: Click "Create trip" to see this optional step. The medical summary in step 7 is printed from a trip.',
    7: tripCreated
      ? 'Step 7 of 7: Click "Print medical summary" to see the printable version.'
      : "Step 7 of 7: The medical summary is on a trip's page. Go back to Trips and create one to see it.",
  };
  return hints[screen];
}

// ── Shared sub-components ─────────────────────────────────────────────────────

function ConsentBadge({ consented }: { consented: boolean }) {
  if (consented) {
    return (
      <span className="pill">
        <span className="w-1.5 h-1.5 rounded-full bg-ink inline-block" />
        Received
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full text-warning bg-warning-bg border border-warning-line">
      <span className="w-1.5 h-1.5 rounded-full bg-warning inline-block" />
      Pending
    </span>
  );
}

function Breadcrumb({ items }: { items: string[] }) {
  return (
    <div className="flex items-center gap-1 text-sm text-muted mb-6 min-w-0 overflow-hidden">
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-1 min-w-0 flex-shrink">
          {i > 0 && <svg className="w-3 h-3 text-subtle flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>}
          <span className={`truncate ${i === items.length - 1 ? "font-semibold text-text" : ""}`}>{item}</span>
        </span>
      ))}
    </div>
  );
}

/** Wraps a clickable element with a prominent bouncing callout + animated ring. */
function ClickHint({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex flex-col items-center max-w-full" style={{ gap: 0 }}>
      <span className="inline-flex items-start gap-2 text-sm font-semibold px-4 py-3 rounded-lg shadow-raise pointer-events-none text-center leading-snug bg-ink text-on-ink"
        style={{ marginBottom: 4, maxWidth: "min(100%, 320px)" }}>
        <svg className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
          <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
        </svg>
        {label}
      </span>
      <span className="pointer-events-none" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '6px solid var(--cc-ink)', marginBottom: 3 }} />
      <span className="relative inline-flex max-w-full">
        <span className="absolute -inset-1.5 rounded-xl pointer-events-none animate-pulse"
          style={{ boxShadow: '0 0 0 2px var(--cc-ink), 0 0 0 5px rgba(19,19,19,0.12)' }} />
        {children}
      </span>
    </span>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-xs font-semibold text-muted uppercase tracking-wide flex-shrink-0">{label}</span>
      <span className="text-sm text-text text-right min-w-0 break-words">{value}</span>
    </div>
  );
}

function PermissionRow({ label, agreed }: { label: string; agreed: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs font-semibold text-muted uppercase tracking-wide min-w-0">{label}</span>
      {agreed ? (
        <span className="text-xs font-bold text-ink flex-shrink-0">✓ Agreed</span>
      ) : (
        <span className="text-xs font-bold text-danger bg-danger-bg border border-danger-line px-2 py-0.5 rounded-full flex-shrink-0">✗ Refused</span>
      )}
    </div>
  );
}

// ── Screen 1: Golfers — empty register, import or add ────────────────────────

function Screen1({ imported, orgName, onImport }: { imported: boolean; orgName: string; onImport: () => void }) {
  if (!imported) {
    return (
      <div className="space-y-8">
        <div className="card p-4 flex items-start gap-3">
          <span className="text-xl flex-shrink-0">👋</span>
          <div>
            <p className="font-semibold text-text text-sm">Welcome to the interactive demo</p>
            <p className="text-muted text-sm mt-0.5 leading-relaxed">
              Follow the amber-highlighted buttons through the workflow. All data is fictional.
            </p>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-text tracking-tight">Golfers</h1>
          <p className="text-muted mt-1 text-sm">Your register is empty. This is the first thing anyone does.</p>
        </div>

        <div className="card p-6 sm:p-10 flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-warm text-ink">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-text">Build your golfer register</h2>
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-3 max-w-full">
            <ClickHint label="Everything starts with the register. Trips come later, if at all. Import your golfers.">
              <button onClick={onImport}
                className="btn btn-primary">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Import membership list
              </button>
            </ClickHint>
            <button disabled className="btn btn-secondary">
              Add golfer individually
            </button>
          </div>
          <p className="text-sm text-muted max-w-sm">
            Both options are available in the real app. This walkthrough follows the import path.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Golfers</h1>
        <p className="text-muted mt-1 text-sm">
          {BASE_GOLFERS.length} golfers imported into the {`${orgName} register`}, each with an unconfirmed parent email. You&apos;ll confirm those next.
        </p>
      </div>

      <div className="card overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b border-line bg-warm flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-text">Register</h2>
          <span className="text-xs text-muted">{BASE_GOLFERS.length} golfers</span>
        </div>
        <div className="divide-y divide-line">
          {BASE_GOLFERS.map((g) => (
            <div key={g.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 sm:px-5 py-3.5">
              <div className="w-8 h-8 rounded-full bg-warm-deep flex items-center justify-center text-xs font-bold text-ink flex-shrink-0">
                {g.first_name.charAt(0)}
              </div>
              <div className="flex-1 min-w-[8rem]">
                <p className="text-sm font-semibold text-text">{g.first_name} {g.last_name}</p>
                <p className="text-xs text-muted">DOB: {g.dob}</p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {g.medical && <span className="text-xs font-bold text-danger bg-danger-bg border border-danger-line px-2 py-0.5 rounded-full">Medical alert</span>}
                <span className="text-xs font-semibold text-warning bg-warning-bg border border-warning-line px-2.5 py-1 rounded-full">Email unconfirmed</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Screen 2: Contact details — confirm parent/guardian emails ──────────────

function Screen2({ golfers, confirmedIds, oscarReplaceOpen, replaceValue, onConfirm, onOpenReplace, onCancelReplace, onReplaceChange, onSaveReplace }: {
  golfers: Golfer[];
  confirmedIds: Set<number>;
  oscarReplaceOpen: boolean;
  replaceValue: string;
  onConfirm: (id: number) => void;
  onOpenReplace: () => void;
  onCancelReplace: () => void;
  onReplaceChange: (v: string) => void;
  onSaveReplace: () => void;
}) {
  const allConfirmed = confirmedIds.size === golfers.length;

  return (
    <div className="space-y-6">
      <Breadcrumb items={["Golfers", "Contact Details"]} />
      <div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Contact details</h1>
        <p className="text-muted mt-1 text-sm">
          Each imported email is held unconfirmed until a staff member confirms it belongs to a parent or guardian. Nothing can be sent until it&apos;s confirmed.
        </p>
      </div>

      <div className="card overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b border-line bg-warm flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-text">Parent / guardian emails</p>
          <span className={`text-sm font-semibold px-3 py-1.5 rounded-lg border whitespace-nowrap ${allConfirmed ? "text-on-ink bg-ink border-ink" : "text-warning bg-warning-bg border-warning-line"}`}>
            {confirmedIds.size} of {golfers.length} confirmed
          </span>
        </div>
        <div className="divide-y divide-line">
          {golfers.map((g) => {
            const confirmed = confirmedIds.has(g.id);
            const isOscar = g.flagged_own_email;
            return (
              <div key={g.id}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 sm:px-5 py-3.5">
                  <div className="w-8 h-8 rounded-full bg-warm-deep flex items-center justify-center text-xs font-bold text-ink flex-shrink-0">
                    {g.first_name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-[9rem]">
                    <p className="text-sm font-semibold text-text">{g.first_name} {g.last_name}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs text-muted break-all">{g.parent_email}</p>
                      {isOscar && !confirmed && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-warning bg-warning-bg border border-warning-line px-2 py-0.5 rounded-full">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
                          Possible own address
                        </span>
                      )}
                    </div>
                  </div>
                  {confirmed ? (
                    <span className="pill">Confirmed</span>
                  ) : isOscar ? (
                    <div className="flex flex-col items-end gap-2 ml-auto max-w-full">
                      <ClickHint label="This looks like Oscar's own address, not a parent's. Replace it.">
                        <button onClick={onOpenReplace}
                          className="btn btn-secondary text-xs px-3">
                          Replace address
                        </button>
                      </ClickHint>
                      <button onClick={() => onConfirm(g.id)}
                        className="btn text-xs px-3 text-warning bg-warning-bg border-warning-line hover:bg-warning-line transition-colors">
                        Confirm anyway
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => onConfirm(g.id)}
                      className="btn btn-secondary text-xs px-3">
                      Confirm
                    </button>
                  )}
                </div>

                {isOscar && !confirmed && oscarReplaceOpen && (
                  <div className="px-4 sm:px-5 pb-4 -mt-1">
                    <div className="card-warm p-4 space-y-3">
                      <label className="label">Parent / guardian email</label>
                      <input
                        type="email"
                        value={replaceValue}
                        onChange={(e) => onReplaceChange(e.target.value)}
                        placeholder="e.g. d.whitfield@email.com"
                        className="input"
                      />
                      <div className="flex flex-wrap items-end gap-3">
                        <ClickHint label="Enter the parent's real address, then save and confirm.">
                          <button
                            onClick={onSaveReplace}
                            disabled={!replaceValue.trim()}
                            className="btn btn-primary text-xs px-4">
                            Save & confirm
                          </button>
                        </ClickHint>
                        <button onClick={onCancelReplace} className="btn btn-ghost text-xs px-3">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {allConfirmed && (
        <div className="card p-4 flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-ink text-on-ink flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <p className="text-sm font-semibold text-text">All emails confirmed. Consent requests can now be sent.</p>
        </div>
      )}
    </div>
  );
}

// ── Screen 3: Send consent requests ──────────────────────────────────────────

function Screen3({ golfers, confirmedCount, sentIds, onSendOne, onSendAll }: {
  golfers: Golfer[];
  confirmedCount: number;
  sentIds: Set<number>;
  onSendOne: (id: number) => void;
  onSendAll: () => void;
}) {
  const allSent = sentIds.size === golfers.length;

  return (
    <div className="space-y-6">
      <Breadcrumb items={["Golfers", "Send Consent"]} />
      <div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Send consent requests</h1>
        <p className="text-muted mt-1 text-sm">
          Send to everyone confirmed in one action, or send to a single parent individually, for example if you&apos;re chasing just one after the rest already have theirs.
        </p>
      </div>

      <div className="card overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b border-line bg-warm flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-text">Confirmed parents</p>
          <span className="text-xs text-muted">{sentIds.size} of {confirmedCount} sent</span>
        </div>
        <div className="divide-y divide-line">
          {golfers.map((g) => {
            const isSent = sentIds.has(g.id);
            return (
              <div key={g.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 sm:px-5 py-3.5">
                <div className="w-8 h-8 rounded-full bg-warm-deep flex items-center justify-center text-xs font-bold text-ink flex-shrink-0">
                  {g.first_name.charAt(0)}
                </div>
                <div className="flex-1 min-w-[9rem]">
                  <p className="text-sm font-semibold text-text">{g.first_name} {g.last_name}</p>
                  <p className="text-xs text-muted break-all">{g.parent_email}</p>
                </div>
                {isSent ? (
                  <span className="pill">Sent</span>
                ) : (
                  <button onClick={() => onSendOne(g.id)}
                    className="btn btn-secondary text-xs px-3">
                    Send
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="card p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-text">Or send to everyone confirmed at once</span>
          <span className="font-display tabular-nums text-2xl font-semibold text-ink">{confirmedCount}</span>
        </div>

        {!allSent ? (
          <ClickHint label="Send to everyone at once, or chase one parent individually. Send to all.">
            <button onClick={onSendAll}
              className="btn btn-primary w-full whitespace-normal text-center leading-snug">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              Send consent requests to all {confirmedCount}
            </button>
          </ClickHint>
        ) : (
          <div className="card-warm p-4 flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-ink text-on-ink flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <p className="text-sm font-semibold text-text">
              {confirmedCount} consent {confirmedCount === 1 ? "request" : "requests"} sent. Each parent gets a unique, secure link by email.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Screen 4: Parent completes the form ──────────────────────────────────────

function Screen4({ submitted, orgName, onSubmit }: { submitted: boolean; orgName: string; onSubmit: () => void }) {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <Breadcrumb items={["Golfers", "Send Consent", "Parent Consent"]} />
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-text tracking-tight">What the parent sees</h1>
        <p className="text-muted mt-1 text-sm">Oscar&apos;s mum opens the link on her phone: no account, no app, no password. The real form is longer than a phone screen, so it scrolls.</p>
      </div>

      <div className="relative mx-auto w-72 max-w-full bg-ink rounded-[28px] shadow-pop p-2">
        <div className="bg-surface rounded-[20px] overflow-hidden max-h-[520px] overflow-y-auto">
          <div className="bg-warm border-b border-line px-4 py-2.5 sticky top-0">
            <p className="text-xs font-semibold text-text">Consent form: Oscar Whitfield</p>
            <p className="text-xs text-muted">{orgName}</p>
          </div>
          <div className="p-4 space-y-4">

            <div>
              <p className="text-xs font-semibold text-text mb-1.5">Parent / guardian details</p>
              <div className="space-y-1.5">
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">Denise Whitfield</div>
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">Relationship: Mother</div>
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">07700 900221</div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-text mb-1.5">Emergency contact 1</p>
              <div className="space-y-1.5">
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">Denise Whitfield, Mother</div>
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">07700 900221</div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-text mb-1.5">Emergency contact 2</p>
              <div className="space-y-1.5">
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">Marcus Whitfield, Father</div>
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">07700 900238</div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-text mb-1.5">GP & surgery</p>
              <div className="space-y-1.5">
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">Dr L. Farooqi</div>
                <div className="h-6 bg-warm rounded-md flex items-center px-2 text-xs text-muted">Millbrook Health Centre · 0161 496 0187</div>
              </div>
            </div>

            <div className="bg-danger-bg border border-danger-line rounded-lg p-2.5 space-y-1">
              <p className="text-xs font-semibold text-danger">Medical conditions</p>
              <p className="text-xs text-danger">Type 1 diabetes. Carries an insulin pen at all times. Check blood glucose before and after play.</p>
            </div>
            <div className="bg-warm border border-line rounded-lg p-2.5 space-y-1">
              <p className="text-xs font-semibold text-text">Allergies</p>
              <p className="text-xs text-muted">None</p>
            </div>
            <div className="bg-warm border border-line rounded-lg p-2.5 space-y-1">
              <p className="text-xs font-semibold text-text">Dietary requirements</p>
              <p className="text-xs text-muted">None</p>
            </div>
            <div className="bg-warm border border-line rounded-lg p-2.5 space-y-1">
              <p className="text-xs font-semibold text-text">Disability & additional needs</p>
              <p className="text-xs text-muted">None</p>
            </div>
            <div className="bg-warm border border-line rounded-lg p-2.5 space-y-1">
              <p className="text-xs font-semibold text-text">Communication needs</p>
              <p className="text-xs text-muted">None</p>
            </div>

            <div className="border-t border-line pt-3 space-y-2">
              <p className="text-xs font-semibold text-text mb-1">Permissions</p>
              {["Participation", "Emergency medical treatment", "Transport", "Data use"].map((label) => (
                <div key={label} className="flex items-center justify-between gap-2">
                  <span className="text-xs text-body">{label}</span>
                  <span className="text-xs font-bold text-ink flex-shrink-0">✓ Agree</span>
                </div>
              ))}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-body">Photography</span>
                <span className="text-xs font-bold text-danger flex-shrink-0">✗ Decline</span>
              </div>
              <p className="text-xs text-warning bg-warning-bg border border-warning-line rounded-lg px-2.5 py-2">
                Denise has chosen not to give photography consent for Oscar. Staff will see this on his record. He shouldn&apos;t appear in club photos or social media.
              </p>
            </div>

            <div className="bg-warm border border-line rounded-lg p-2.5">
              <p className="text-xs text-body leading-relaxed">
                I confirm I have parental responsibility for Oscar Whitfield and that the information above is accurate.
              </p>
            </div>

            <div>
              <p className="text-xs text-muted mb-1">Parent / guardian signature</p>
              <div className="h-8 bg-warm border border-dashed border-line-strong rounded-md flex items-center justify-center">
                <span className="text-xs text-muted italic">Denise Whitfield</span>
              </div>
            </div>

            {!submitted ? (
              <ClickHint label="One form covers consent, contacts, medical and permissions. Submit as the parent.">
                <button onClick={onSubmit} className="w-full min-h-[44px] px-4 py-2 bg-ink hover:bg-ink-hover text-on-ink text-xs font-bold rounded-lg transition-colors">
                  Submit consent ✓
                </button>
              </ClickHint>
            ) : (
              <div className="w-full py-3 bg-warm border border-line text-ink text-xs font-bold rounded-lg text-center">
                Consent submitted ✓
              </div>
            )}
          </div>
          <div className="sticky bottom-0 -mt-2 px-4 py-2 text-center text-xs font-semibold text-muted bg-surface/95 border-t border-line pointer-events-none">
            Scroll for more ↓
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Screen 5: Golfer record — full consent visible, no trip needed ──────────

function Screen5({ orgName }: { orgName: string }) {
  return (
    <div className="space-y-6">
      <Breadcrumb items={["Golfers", "Oscar Whitfield"]} />

      <div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Oscar Whitfield</h1>
        <p className="text-muted text-sm mt-0.5">DOB: 03 Sep 2010 · {orgName} register</p>
        <p className="text-ink text-sm font-semibold mt-2">Everything below is visible from Oscar&apos;s own record, no trip needed. Scroll down, then click Next to continue.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-text text-sm border-b border-line pb-3">Parent / Guardian</h3>
          <Detail label="Name" value="Denise Whitfield" />
          <Detail label="Relationship" value="Mother" />
          <Detail label="Mobile" value="07700 900221" />
          <Detail label="Email" value="d.whitfield@email.com, confirmed" />
        </div>
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-text text-sm border-b border-line pb-3">Emergency Contact 1</h3>
          <Detail label="Name" value="Denise Whitfield" />
          <Detail label="Relationship" value="Mother" />
          <Detail label="Mobile" value="07700 900221" />
        </div>
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-text text-sm border-b border-line pb-3">Emergency Contact 2</h3>
          <Detail label="Name" value="Marcus Whitfield" />
          <Detail label="Relationship" value="Father" />
          <Detail label="Mobile" value="07700 900238" />
        </div>
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-text text-sm border-b border-line pb-3">GP Details</h3>
          <Detail label="GP name" value="Dr L. Farooqi" />
          <Detail label="Surgery" value="Millbrook Health Centre" />
          <Detail label="Phone" value="0161 496 0187" />
        </div>

        <div className="md:col-span-2 bg-danger-bg border border-danger-line rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-danger flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
            <h3 className="font-bold text-danger text-sm uppercase tracking-wide">Medical Alert</h3>
          </div>
          <p className="text-sm text-danger leading-relaxed">
            Type 1 diabetes. Carries an insulin pen at all times. Check blood glucose before and after play.
          </p>
        </div>

        <div className="md:col-span-2 card p-5 space-y-3">
          <h3 className="font-semibold text-text text-sm border-b border-line pb-3">Permissions</h3>
          <PermissionRow label="Participation" agreed={true} />
          <PermissionRow label="Emergency medical treatment" agreed={true} />
          <PermissionRow label="Transport" agreed={true} />
          <PermissionRow label="Photography" agreed={false} />
          <PermissionRow label="Data use" agreed={true} />
          <p className="text-xs text-danger bg-danger-bg border border-danger-line rounded-lg px-3 py-2 mt-2">
            Photography has been refused for Oscar. Staff need to know not to include him in any club photos or social media.
          </p>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-text text-sm mb-3">Signature</h3>
        <p className="text-sm text-body">Signed by <strong className="text-text">Denise Whitfield</strong> on <strong className="text-text">{new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</strong></p>
      </div>
    </div>
  );
}

// ── Screen 6: Trips ───────────────────────────────────────────────────────────

function Screen6({ tripCreated, addedIds, golfers, onCreateTrip, onAddGolfer }: {
  tripCreated: boolean;
  addedIds: Set<number>;
  golfers: Golfer[];
  onCreateTrip: () => void;
  onAddGolfer: (id: number) => void;
}) {
  return (
    <div className="max-w-2xl space-y-6">
      <Breadcrumb items={["Golfers", "Trips"]} />
      <div>
        <div className="pill bg-surface border-line-strong text-muted mb-3">
          Optional
        </div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Trips</h1>
        <p className="text-muted mt-1 text-sm max-w-lg">
          Most golf clubs never create a trip. Golfers stay in the register and get consent requests directly. This step is optional, and mainly used by county unions to organise an away day.
        </p>
      </div>

      {!tripCreated ? (
        <div className="card p-5 sm:p-6 space-y-5">
          <div>
            <label className="label">Trip name</label>
            <input value="" readOnly placeholder={TRIP_NAME}
              className="input bg-warm" />
          </div>
          <div>
            <label className="label">Venue</label>
            <input value="" readOnly placeholder={TRIP_VENUE}
              className="input bg-warm" />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <ClickHint label="Golfers come from the register, not re-entered. This step is optional. Create the trip.">
              <button onClick={onCreateTrip}
                className="btn btn-primary">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Create trip
              </button>
            </ClickHint>
          </div>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="px-4 sm:px-5 py-3.5 border-b border-line bg-warm">
            <p className="text-sm font-semibold text-text">{TRIP_NAME}</p>
            <p className="text-xs text-muted">{TRIP_VENUE}</p>
          </div>
          <div className="px-4 sm:px-5 py-3 border-b border-line">
            <p className="text-sm text-body">Golfers on this trip are added from the register, so nothing is re-entered.</p>
          </div>
          <div className="divide-y divide-line">
            {golfers.map((g) => {
              const added = addedIds.has(g.id);
              const isFirstUnadded = !added && addedIds.size === 0
                && golfers.find(x => !addedIds.has(x.id))?.id === g.id;
              return (
                <div key={g.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 sm:px-5 py-3.5">
                  <div className="w-8 h-8 rounded-full bg-warm-deep flex items-center justify-center text-xs font-bold text-ink flex-shrink-0">
                    {g.first_name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-[9rem]">
                    <p className="text-sm font-semibold text-text">{g.first_name} {g.last_name}</p>
                    <p className="text-xs text-muted">{added ? "Added from register, consent already on file" : "In register, not yet added"}</p>
                  </div>
                  {added ? (
                    <ConsentBadge consented={true} />
                  ) : isFirstUnadded ? (
                    <div className="ml-auto max-w-full">
                      <ClickHint label="Add at least one golfer to continue.">
                        <button onClick={() => onAddGolfer(g.id)}
                          className="btn btn-secondary text-xs px-3">
                          Add to trip
                        </button>
                      </ClickHint>
                    </div>
                  ) : (
                    <button onClick={() => onAddGolfer(g.id)}
                      className="btn btn-secondary text-xs px-3">
                      Add to trip
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Screen 7: Medical summary, printed from the trip page ────────────────────
// The app has a medical summary per trip only (/dashboard/trips/[id]/medical-summary),
// so the demo shows it on the trip and explains where it is if no trip was made.

function Screen7({ golfers, tripCreated, onPrint, onGoToTrips }: { golfers: Golfer[]; tripCreated: boolean; onPrint: () => void; onGoToTrips: () => void }) {
  const withMedical = golfers.filter(g => g.medical);

  if (!tripCreated) {
    return (
      <div className="space-y-6">
        <Breadcrumb items={["Trips", "Medical Summary"]} />
        <div className="card p-5 sm:p-6 space-y-4">
          <h1 className="text-xl font-semibold text-text tracking-tight">Medical summary</h1>
          <p className="text-sm text-body">
            The medical summary is printed from a trip&apos;s page: every golfer on the trip listed, medical alerts highlighted. You skipped creating a trip, so there isn&apos;t one to show yet.
          </p>
          <button onClick={onGoToTrips} className="btn btn-primary">
            Go back to Trips
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumb items={["Trips", TRIP_NAME, "Medical Summary"]} />

      <div className="card p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5 mb-5">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-text tracking-tight">Medical summary</h1>
            <p className="text-muted text-sm mt-0.5">
              {`${TRIP_NAME} · ${TRIP_VENUE}`}
            </p>
          </div>
          <div className="icon-tile">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center mb-5">
          <div>
            <p className="font-display tabular-nums text-2xl font-semibold text-text">{golfers.length}</p>
            <p className="text-xs font-semibold text-muted uppercase tracking-wide mt-0.5">Golfers</p>
          </div>
          <div>
            <p className="font-display tabular-nums text-2xl font-semibold text-danger">{withMedical.length}</p>
            <p className="text-xs font-semibold text-muted uppercase tracking-wide mt-0.5">Medical alerts</p>
          </div>
        </div>
        <ClickHint label="One summary for the team manager to carry on the trip. Print it.">
          <button onClick={onPrint}
            className="btn btn-primary w-full">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            Print medical summary
          </button>
        </ClickHint>
      </div>

      <p className="text-sm text-body bg-surface border border-line rounded-xl px-4 py-3">
        You&apos;ll find this on the trip&apos;s page: every golfer on the trip listed, medical alerts highlighted.
      </p>

      <div className="space-y-3">
        <h2 className="eyebrow">Golfers on this trip</h2>
        {golfers.map(g => (
          <div key={g.id} className={`rounded-xl p-4 sm:p-5 space-y-2 border ${g.medical ? "bg-danger-bg border-danger-line" : "bg-surface border-line shadow-card"}`}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${g.medical ? "bg-surface text-danger" : "bg-warm text-ink"}`}>
                {g.medical ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`font-semibold ${g.medical ? "text-danger" : "text-text"}`}>{g.first_name} {g.last_name}</p>
                <p className={`text-xs ${g.medical ? "text-danger" : "text-muted"}`}>DOB: {g.dob}</p>
              </div>
              {g.medical ? (
                <span className="text-xs font-bold text-danger bg-surface border border-danger-line px-2.5 py-1 rounded-full flex-shrink-0">MEDICAL</span>
              ) : (
                <span className="pill text-muted flex-shrink-0">No alerts</span>
              )}
            </div>
            {g.medical && <p className="text-sm text-danger leading-relaxed">{g.medical}</p>}
            <div className={`flex flex-wrap gap-x-6 gap-y-1 text-xs ${g.medical ? "text-danger" : "text-muted"} pt-1`}>
              <span>Emergency contact: {g.emergency_contact}</span>
              <span>GP: {g.gp}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5 sm:p-6 text-center space-y-4">
        <div className="flex items-start sm:items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-ink text-on-ink">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="text-left">
            <p className="font-semibold text-text">That&apos;s the walkthrough.</p>
            <p className="text-muted text-sm">Everything starts and ends with the register. Trips are just an optional way to group golfers for a specific event.</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <a href="/pricing" className="btn btn-primary">
            See pricing
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Print preview modal ───────────────────────────────────────────────────────

function PrintPreviewModal({ golfers, orgName, onClose }: {
  golfers: Golfer[];
  orgName: string;
  onClose: () => void;
}) {
  const withMedical = golfers.filter(g => g.medical);
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-10 px-4 bg-ink/60">
      <div className="bg-surface w-full max-w-2xl rounded-xl shadow-pop print:shadow-none print:rounded-none">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-line print:hidden">
          <p className="text-sm font-semibold text-text">Print preview</p>
          <div className="flex items-center gap-2">
            <button onClick={() => window.print()}
              className="btn btn-primary text-xs px-4">
              Print
            </button>
            <button onClick={onClose} className="btn btn-ghost text-xs px-3">
              Close
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-8 text-black">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-black pb-4 mb-4">
            <div>
              <p className="text-xl font-bold">{orgName}</p>
              <p className="text-sm">Medical & Emergency Contact Summary</p>
            </div>
            <div className="text-right text-sm">
              <p>{TRIP_NAME}</p>
              <p>{TRIP_VENUE}</p>
              <p>Printed {today}</p>
            </div>
          </div>

          <p className="text-xs mb-4">
            Carried by the team manager on the day. Not for wider distribution: contains special category medical data.
          </p>

          <div className="space-y-4">
            {golfers.map((g) => (
              <div key={g.id} className={`border rounded-md p-3 ${g.medical ? "border-black" : "border-gray-400"}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold">{g.first_name} {g.last_name} <span className="font-normal text-sm">· DOB {g.dob}</span></p>
                  {g.medical
                    ? <span className="text-xs font-bold border border-black px-2 py-0.5 rounded">MEDICAL ALERT</span>
                    : <span className="text-xs text-gray-500">No medical alerts</span>}
                </div>
                {g.medical && <p className="text-sm mt-1">{g.medical}</p>}
                <div className="flex flex-wrap gap-x-6 text-sm mt-1">
                  <span>Emergency contact: {g.emergency_contact}</span>
                  <span>GP: {g.gp}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-6">
            {withMedical.length} of {golfers.length} golfers listed have a recorded medical alert.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Main demo page ────────────────────────────────────────────────────────────

export default function DemoPage() {
  const [screen, setScreen] = useState(1);
  const [fading, setFading] = useState(false);
  const [imported, setImported] = useState(false);
  const [confirmedIds, setConfirmedIds] = useState<Set<number>>(new Set());
  const [oscarReplaceOpen, setOscarReplaceOpen] = useState(false);
  const [oscarEmailOverride, setOscarEmailOverride] = useState<string | null>(null);
  const [replaceValue, setReplaceValue] = useState("d.whitfield@email.com");
  const [sentIds, setSentIds] = useState<Set<number>>(new Set());
  const [parentSubmitted, setParentSubmitted] = useState(false);
  const [tripCreated, setTripCreated] = useState(false);
  const [addedToTripIds, setAddedToTripIds] = useState<Set<number>>(new Set());
  const [printOpen, setPrintOpen] = useState(false);

  const golfers = BASE_GOLFERS.map((g) =>
    g.id === 2 && oscarEmailOverride ? { ...g, parent_email: oscarEmailOverride } : g
  );

  const orgName = ORG_NAME;

  const navigate = (to: number) => {
    setFading(true);
    setTimeout(() => {
      setScreen(to);
      setFading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 180);
  };

  const resetProgress = () => {
    setImported(false);
    setConfirmedIds(new Set());
    setOscarReplaceOpen(false);
    setOscarEmailOverride(null);
    setReplaceValue("d.whitfield@email.com");
    setSentIds(new Set());
    setParentSubmitted(false);
    setTripCreated(false);
    setAddedToTripIds(new Set());
    setPrintOpen(false);
  };

  const restart = () => {
    resetProgress();
    navigate(1);
  };

  const confirmedCount = confirmedIds.size;

  const nextGateReason = (): string | null => {
    if (screen === 1 && !imported) return "Import golfers to continue";
    if (screen === 2 && confirmedCount < golfers.length) return `Confirm all ${golfers.length} to continue`;
    // Satisfied by either route — sending to all four individually, or one
    // click of "Send to all" — both converge on the same sentIds state, so
    // neither route is blocked and neither can be skipped in favour of the
    // other.
    if (screen === 3 && sentIds.size < golfers.length) return `Send to all ${golfers.length} to continue`;
    if (screen === 4 && !parentSubmitted) return "Simulate the parent submitting to continue";
    if (screen === 6 && tripCreated && addedToTripIds.size === 0) return "Add a golfer to the trip to continue";
    return null;
  };
  const gateReason = nextGateReason();
  const nextDisabled = gateReason !== null;

  return (
    <div className="min-h-screen bg-warm">
      <div className="print:hidden">

        {/* Demo banner */}
        <div className="text-center py-2 px-4 text-xs font-semibold leading-relaxed bg-ink text-on-ink">
          <span className="hidden sm:inline">This is a demo. No real data is stored · Fictional data only · Screen layouts are for illustration purposes only</span>
          <span className="sm:hidden">Demo only. No real data stored</span>
        </div>

        {/* Demo controls */}
        <div className="sticky top-0 z-40 bg-surface border-b border-line shadow-card px-4 py-2">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span className="text-xs font-semibold text-muted whitespace-nowrap hidden sm:block">
                Step {screen}/{SCREENS.length}
              </span>
              <div className="flex-1 bg-warm-deep rounded-full h-1.5 min-w-0">
                <div className="h-1.5 rounded-full transition-all duration-500 bg-ink"
                  style={{ width: `${(screen / SCREENS.length) * 100}%` }} />
              </div>
              <span className="text-xs font-semibold text-text whitespace-nowrap hidden sm:block">
                {SCREENS.find(s => s.id === screen)?.label}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={restart}
                className="btn btn-secondary text-xs px-3">
                ↺ Restart
              </button>
              <Link href="/pricing"
                className="btn btn-primary text-xs px-3">
                Sign up now →
              </Link>
            </div>
          </div>
        </div>

        {/* Per-screen guidance strip */}
        <div className="px-4 py-3 bg-warm-deep border-b border-line-strong">
          <div className="max-w-6xl mx-auto flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0 text-ink" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-sm font-semibold text-ink leading-snug">
              {hintFor(screen, imported, tripCreated)}
            </p>
          </div>
        </div>

        {/* Fake app nav */}
        <nav className="bg-surface border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-6 min-w-0">
              <Brand size={32} textClassName="text-sm" />
              <div className="hidden sm:flex items-center gap-1">
                {["Golfers", "Trips", "Archived"].map((label) => (
                  <span key={label}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${label === "Golfers" ? "text-ink bg-warm" : "text-muted"}`}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="text-muted text-xs hidden md:block">{orgName}</span>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-ink text-on-ink flex-shrink-0">
                  SM
                </div>
                <span className="text-text text-xs font-semibold hidden sm:block">Sarah Mitchell</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Screen content */}
        <main
          className="max-w-6xl mx-auto px-4 sm:px-6 py-8"
          style={{ opacity: fading ? 0 : 1, transition: "opacity 0.18s ease" }}>

          {screen === 1 && (
            <Screen1 imported={imported} orgName={orgName} onImport={() => setImported(true)} />
          )}
          {screen === 2 && (
            <Screen2
              golfers={golfers}
              confirmedIds={confirmedIds}
              oscarReplaceOpen={oscarReplaceOpen}
              replaceValue={replaceValue}
              onConfirm={(id) => { setConfirmedIds(prev => new Set([...prev, id])); setOscarReplaceOpen(false); }}
              onOpenReplace={() => setOscarReplaceOpen(true)}
              onCancelReplace={() => setOscarReplaceOpen(false)}
              onReplaceChange={setReplaceValue}
              onSaveReplace={() => {
                setOscarEmailOverride(replaceValue.trim());
                setConfirmedIds(prev => new Set([...prev, 2]));
                setOscarReplaceOpen(false);
              }}
            />
          )}
          {screen === 3 && (
            <Screen3
              golfers={golfers}
              confirmedCount={confirmedCount}
              sentIds={sentIds}
              onSendOne={(id) => setSentIds(prev => new Set([...prev, id]))}
              onSendAll={() => setSentIds(new Set(golfers.map(g => g.id)))}
            />
          )}
          {screen === 4 && (
            <Screen4 submitted={parentSubmitted} orgName={orgName} onSubmit={() => setParentSubmitted(true)} />
          )}
          {screen === 5 && <Screen5 orgName={orgName} />}
          {screen === 6 && (
            <Screen6
              tripCreated={tripCreated}
              addedIds={addedToTripIds}
              golfers={golfers}
              onCreateTrip={() => setTripCreated(true)}
              onAddGolfer={(id) => setAddedToTripIds(prev => new Set([...prev, id]))}
            />
          )}
          {screen === 7 && (
            <Screen7
              golfers={golfers.filter(g => addedToTripIds.has(g.id))}
              tripCreated={tripCreated}
              onPrint={() => setPrintOpen(true)}
              onGoToTrips={() => navigate(6)}
            />
          )}

          {/* Step navigation */}
          <div className="flex items-end justify-between gap-3 pt-8 mt-8 border-t border-line-strong">
            <button onClick={() => navigate(Math.max(1, screen - 1))} disabled={screen === 1}
              className="btn btn-ghost -ml-3 flex-shrink-0">
              ← Back
            </button>
            {screen < SCREENS.length ? (
              <div className="flex flex-col items-end gap-1.5 min-w-0">
                {gateReason && (
                  <span className="text-sm font-semibold text-ink bg-surface border border-line-strong rounded-lg px-3 py-2 shadow-card text-right">{gateReason}</span>
                )}
                {screen === 1 && imported ? (
                  // The register view has no other control to carry guidance
                  // toward — Next is the only remaining action once import
                  // is done, so the callout moves here rather than leaving
                  // the user to find an unmarked enabled button.
                  <ClickHint label="The register is built. Click Next to confirm parent contact details.">
                    <button
                      onClick={() => navigate(screen + 1)}
                      disabled={nextDisabled}
                      className="btn btn-primary">
                      Next: {SCREENS.find(s => s.id === screen + 1)?.label}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </button>
                  </ClickHint>
                ) : screen === 5 ? (
                  // Step 5 has no other control to carry its guidance — the
                  // golfer record is read-only, so the reason moves onto the
                  // Next button instead of being stranded in the hint strip.
                  <ClickHint label="Everything is visible from the golfer's own record, no trip needed. Continue.">
                    <button
                      onClick={() => navigate(screen + 1)}
                      disabled={nextDisabled}
                      className="btn btn-primary">
                      Next: {SCREENS.find(s => s.id === screen + 1)?.label}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </button>
                  </ClickHint>
                ) : (
                  <button
                    onClick={() => navigate(screen + 1)}
                    disabled={nextDisabled}
                    className="btn btn-primary">
                    Next: {SCREENS.find(s => s.id === screen + 1)?.label}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                )}
              </div>
            ) : (
              <span />
            )}
          </div>
        </main>
      </div>

      {printOpen && (
        <PrintPreviewModal
          golfers={golfers.filter(g => addedToTripIds.has(g.id))}
          orgName={orgName}
          onClose={() => setPrintOpen(false)}
        />
      )}
    </div>
  );
}
