# KVK Pulwama CMS — Payload-First Security Specification

## 1. Data Invariants
- Public visitors can read (`get`, `list`) non-PII institutional content (`/siteConfig`, `/heroSlides`, `/frontCards`, `/events`, `/notices`, `/seedStock`).
- Only verified Admins (`isAdmin()`, defined as `request.auth.token.email_verified == true` and either the bootstrapped institutional email `pcpulwama@gmail.com` or an existing UID record in `/admins/{uid}`) may `create`, `update`, or `delete` CMS content.
- `/admins/{uid}` contains staff email addresses (PII) and is strictly restricted to `isOwner(uid)` or `isAdmin()` for `get`, and `isAdmin()` for `list`/`create`/`delete`. No unauthenticated or non-admin user can read `/admins`.
- Every document write validates strict key sets (`hasAll` + `hasOnly`), string `.size()` bounds, regex-validated document IDs (`^[a-zA-Z0-9_\-]+$`), immutable `createdAt`/`authorId` fields on update, and server-side timestamps (`request.time`).

## 2. Dirty Dozen Adversarial Payloads (Must All Yield PERMISSION_DENIED)
1. **Unauthenticated Event Creation**: `create /events/evt1` with `auth == null` -> Rejected (`!isSignedIn()`).
2. **Non-Admin Signed-In User Writing Event**: `create /events/evt2` with `email == 'random@gmail.com'` -> Rejected (`!isAdmin()`).
3. **Unverified Bootstrapped Admin Email Spoof**: `create /events/evt3` with `email == 'pcpulwama@gmail.com'` and `email_verified == false` -> Rejected (`email_verified == true` required).
4. **Shadow Field Injection on Notice**: `create /notices/n1` with `{ ..., isOfficial: true }` -> Rejected (`keys().hasOnly(...)`).
5. **Oversized Document ID Poisoning**: `create /events/<150-char-id>` -> Rejected (`isValidId(eventId)` enforces `<= 128`).
6. **1MB Payload / String Exhaustion on Event Summary**: `create /events/evt4` with `summary.size() == 5000` -> Rejected (`summary.size() <= 800`).
7. **Author ID Spoofing on Event**: Admin creates `/events/evt5` with `authorId: 'someone-else'` -> Rejected (`data.authorId == request.auth.uid`).
8. **Client Timestamp Forgery**: Admin creates `/notices/n2` with `createdAt: '2020-01-01'` -> Rejected (`data.createdAt == request.time`).
9. **Immutable `createdAt` Tampering on Update**: Admin updates `/events/evt1` changing `createdAt` -> Rejected (`incoming().createdAt == existing().createdAt`).
10. **PII Leak / Scraping of `/admins`**: Non-admin signed-in user executes `list /admins` or `get /admins/otherUid` -> Rejected (`!isAdmin()`).
11. **Self-Privilege Escalation on `/admins`**: Non-admin user executes `create /admins/{theirUid}` with `role: 'admin'` -> Rejected (`!isAdmin()`).
12. **Invalid Enum Injection on SeedStock**: Admin creates `/seedStock/s1` with `status: 'FreeForever'` -> Rejected (`status in ['Available', 'Limited Stock', 'Booking Open']`).
