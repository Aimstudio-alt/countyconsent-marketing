# Data Processing Agreement: draft additions (not in force)

DRAFT for review. These lines are proposed for the next version of the online
DPA (app/legal/_content/data-processing-agreement.md). They do not change any
agreement already signed. QUESTION: are there signed DPAs (paper or PDF) with
any county? If so, these lines would be offered to them as a separate addendum.

Section numbers refer to the countyconsent.co.uk version (11 sections, with
section 5 on DBS checks). The countyconsent.uk version lacks section 5 and
should be brought into line first.

## Section 2, table: replace two rows

| Item | Detail |
|---|---|
| **Type of personal data** | Names, dates of birth, contact details, golfer photos, parental consent responses and the details recorded when a form is signed (date, time, IP address, browser and device details, which link was used), and related safeguarding information, including medical, allergy, disability, communication and support needs that parents give. For the adults whose checks you record: (unchanged) |
| **Nature and purpose** | Storage, organisation, retrieval and transmission of consent and safeguarding data, including copying a trip's details to the phones of staff you allow (Trip Packs, section 6) |

## New section 6: Trip Packs on staff phones (renumber later sections)

The Service lets staff you allow download a Trip Pack: a copy of a trip's
golfer details for use without a signal, held in the CountyConsent app on an
iPhone or Android phone.

- You decide which staff may download Trip Packs, and you can remove that
  permission at any time. Each grant and removal is recorded in your audit log.
- A Trip Pack holds, for each golfer on the trip: name, date of birth, photo;
  medical, allergy and disability details where given; communication needs and
  other help or support; up to two emergency contacts; the parent or
  guardian's name and phone numbers; GP details; and consent form status. It
  holds no addresses or email addresses.
- On the phone the pack is encrypted (AES-256-GCM) under a key that is itself
  protected by the staff member's PIN of 6 to 12 digits, and on Android also by
  the phone's hardware key store. Fingerprint or face unlock is optional and is
  checked by the phone; no biometric data reaches the app or us. The app is set
  to exclude Trip Packs from iCloud and Google backups.
- The app deletes a pack once the day after the trip ends is over (midnight,
  UK time), the next time its Trip Packs or offline screen is opened. Packs are
  also deleted by the staff member's delete button, after 5 wrong PINs, through
  "Forgotten your app PIN?", and when the app is removed.
- We cannot delete a pack from a phone remotely, and the app does not yet
  report deletions back to us. A pack on a phone that is off, or where the app
  is not opened, stays on the phone, encrypted, until the app is next opened.
- We record who downloaded each pack, the trip, the time, the number of
  golfers, and a random identifier for the app installation. We do not record
  the phone's name, model or location. These records are in your audit log.
- You are responsible for your rules on which phones staff may use and for
  telling staff to report a lost phone to you. QUESTION: should we commit to a
  response when told of a lost phone (for example, removing that person's
  permission)? Removing permission stops new downloads; it does not reach a
  pack already on the phone.

## Section 6 (Subprocessors) table: amend one row, add a note

| Subprocessor | Purpose | Location |
|---|---|---|
| Supabase | Database, file storage (golfer photos) and backups | Ireland (eu-west-1) |

Note under the table: Apple and Google distribute the phone app. They are not
sent golfer data or Trip Pack contents, so they are not subprocessors for
that data. QUESTION: confirm Resend's sending region (the table says United
States) and Golf Genius's location before publishing.

## Section 3 or a new line in Security: backups

Database backups are kept by Supabase for QUESTION: number of days. Golfer
photos are copied each night to a separate private Supabase store; a photo
removed from the Service is kept there for 30 days and then deleted, or
straight away when a golfer's record is erased on request.
