# KVK Pulwama CMS — Payload-First Security Specification

## 1. Data Invariants
- Public visitors can read (`get`, `list`) non-PII institutional portal content across `/siteConfig`, `/heroSlides`, `/frontCards`, `/events`, `/notices`, `/seedStock`, `/infoCards`, `/leaders`, `/thrustAreas`, `/oftDemos`, `/fldDemos`, `/trainings`, `/successStories`, `/machinery`, `/staffMembers`, `/publications`, `/galleryItems`, `/weatherAdvisory`, and `/weatherCrops`.
- Only verified Admins (`isAdmin()`, defined as `request.auth.token.email_verified == true` and either the bootstrapped institutional email `pcpulwama@gmail.com` or an existing UID record in `/admins/{uid}`) may `create`, `update`, or `delete` CMS content.
- `/admins/{uid}` contains administrator email PII and is strictly restricted to `isOwner(uid)` or `isAdmin()` for `get`, and `isAdmin()` for `list`/`create`/`delete`.
- Every document write validates strict key sets (`hasAll` + `hasOnly`), string `.size()` bounds, bounded list arrays (`<= 15` items), regex-validated document IDs (`^[a-zA-Z0-9_\-]+$`), immutable `createdAt`/`authorId` fields on update, and server-side timestamps (`request.time`).

## 2. Dirty Dozen Adversarial Payloads (Must All Yield PERMISSION_DENIED)
1. **Unauthenticated Event Creation**: `create /events/evt1` with `auth == null` -> Rejected (`!isSignedIn()`).
2. **Non-Admin Signed-In User Writing Leadership/Team**: `create /leaders/l1` or `/staffMembers/s1` with `email == 'random@gmail.com'` -> Rejected (`!isAdmin()`).
3. **Unverified Bootstrapped Admin Email Spoof**: `create /events/evt3` with `email == 'pcpulwama@gmail.com'` and `email_verified == false` -> Rejected (`email_verified == true` required).
4. **Shadow Field Injection on Notice**: `create /notices/n1` with `{ ..., isOfficial: true }` -> Rejected (`keys().hasOnly(...)`).
5. **Oversized Document ID Poisoning**: `create /galleryItems/<150-char-id>` -> Rejected (`isValidId(...)` enforces `<= 128`).
6. **Payload Exhaustion on ThrustArea Points**: `create /thrustAreas/t1` with `points.size() == 25` -> Rejected (`isValidStringList(data.points, 15, 400)`).
7. **Author ID Spoofing on Publication**: Admin creates `/publications/p1` with `authorId: 'someone-else'` -> Rejected (`data.authorId == request.auth.uid`).
8. **Client Timestamp Forgery**: Admin creates `/notices/n2` with `createdAt: '2020-01-01'` -> Rejected (`data.createdAt == request.time`).
9. **Immutable `createdAt` Tampering on Update**: Admin updates `/machinery/m1` changing `createdAt` -> Rejected (`incoming().createdAt == existing().createdAt`).
10. **PII Leak / Scraping of `/admins`**: Non-admin signed-in user executes `list /admins` or `get /admins/otherUid` -> Rejected (`!isAdmin()`).
11. **Self-Privilege Escalation on `/admins`**: Non-admin user executes `create /admins/{theirUid}` with `role: 'admin'` -> Rejected (`!isAdmin()`).
12. **Invalid Enum Injection on Training/Machinery**: Admin creates `/trainings/t1` with `status: 'FreeForever'` -> Rejected (`status in ['Open', 'Filling Fast', 'Closed']`).
