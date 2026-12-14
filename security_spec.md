# Firestore Security Specification

## 1. Data Invariants
1. Public catalog content (`/books/{bookId}`, `/articles/{articleId}`, `/site_meta/catalog`) is publicly readable (`get` and `list`) so visitors can view published books and articles without signing in.
2. All mutations (`create`, `update`, `delete`) on `/books`, `/articles`, and `/site_meta` are strictly restricted to a verified website administrator (`request.auth != null && request.auth.token.email_verified == true` AND either matching the bootstrapped owner email `ubamadupossible@gmail.com` or existing in `/admins/{request.auth.uid}`).
3. No unverified email accounts, anonymous accounts, or non-admin authenticated users may create, modify, or delete any document.
4. Every document ID must satisfy `^[a-zA-Z0-9_-]+$` and length `<= 128`.
5. Every string field enforces strict `.size()` bounds and `hasOnly` / `hasAll` key checks prevent shadow fields or resource exhaustion.
6. `ownerId` and `createdAt` (`request.time`) are immutable after creation.
7. `/admins/{adminId}` cannot be written from client SDKs (preventing privilege escalation).

## 2. Dirty Dozen Adversarial Payloads
1. **Unauthenticated Create Book**: `{ title: "Hack", ... }` without auth -> `PERMISSION_DENIED`.
2. **Non-Admin Authenticated Create Book**: Signed-in user `other@example.com` tries to create `/books/hack` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: User with `email: "ubamadupossible@gmail.com"` and `email_verified: false` attempts create -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Book Create**: Admin sends `{ ...validBook, isFeaturedOverride: true }` -> `PERMISSION_DENIED` (`hasOnly` rejects extra key).
5. **Shadow Field Injection on Article Update**: Admin updates article with `{ title: "New", adminBypass: true }` -> `PERMISSION_DENIED`.
6. **ID Poisoning**: Admin creates `/books/bad$id..with..slash` or 300-char ID -> `PERMISSION_DENIED` (`isValidId` fails).
7. **Client-Spoofed OwnerId**: Admin creates book with `ownerId: "different-uid"` -> `PERMISSION_DENIED` (`data.ownerId == request.auth.uid`).
8. **Client-Spoofed Timestamp**: Admin creates book with past `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
9. **Immutable Field Mutation**: Admin updates `createdAt` or `ownerId` on existing book -> `PERMISSION_DENIED`.
10. **String Size Exhaustion**: Admin sends 1MB string in `description` or `title` -> `PERMISSION_DENIED`.
11. **Unbounded Array / Invalid Element**: Admin sends 25 items in `highlights` or numeric `highlights[0]` -> `PERMISSION_DENIED`.
12. **Self-Assigned Admin Escalation**: Regular user writes `/admins/{uid}` with `{ email: "attacker@x.com", role: "admin" }` -> `PERMISSION_DENIED`.
