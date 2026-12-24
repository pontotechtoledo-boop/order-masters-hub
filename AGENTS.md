<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep all PontoTech visual roles centralized as semantic tokens in `src/styles.css` so every screen stays theme-consistent.
- Reuse password guidance and validation across signup and recovery; hosted Auth remains the security boundary and breached-password protection must stay enabled.
- Validate CPF/CNPJ in the shared registration helper and the Auth insert trigger, and copy identity only from supplied signup metadata; this prevents preset names and invalid documents.
- Normalize signup emails and interpret Auth duplicate responses without exposing account lists; hosted Auth uniqueness remains the account boundary.
- Public previews import only presentation modules and static data, never operational routes or loaders; the same sidebar serves paid and preview screens.
- Public Stripe onboarding uses a private server-created purchase, verified invoice or one-time PaymentIntent settlement and one-use activation authorized by the purchase browser capability or email invite before account access; never attach a legacy customer by unauthenticated email match.
- Retry public-purchase Stripe identity binding even after local provisioning; activation uses the random Auth invite capability with a non-renewing expiry so partial failures and webhook retries stay recoverable.
- Keep subscription rules in a shared domain module and enforce writes in database triggers; client UI is never an access boundary.
- Derive operational write access only from the latest live paid subscription through organization_has_write_access, never legacy trial dates; keep the dashboard closed until billing is verified.
- Render first-time unpaid accounts in a separate non-operational preview using the shared sidebar and overview; never mount operational loaders or dialogs there, and keep payment tied to authenticated billing.
- Carry optional catalog-validated plan selection through signup, email confirmation and login URLs; selecting a plan never charges without checkout confirmation.
- Process signed Stripe events transactionally through a service-role-only database function with event deduplication and chronological subscription updates.
- Resolve checkout through authenticated server-created transactions bound to the organization's authorized billing manager; never trust checkout custom data supplied directly by the browser.
- Reuse the subscription page in the dashboard and dedicated authenticated billing route so both entry points share checkout and status behavior.
- Use authenticated Stripe embedded checkout for subscription CTAs; preserve legacy paid periods without converting provider IDs or silently transferring recurring charges.
- Derive Stripe checkout environment strictly from valid publishable token prefixes, while operational access always reads live billing records.
- Route all dashboard section selections through one navigation handler so sidebar expansion and scroll reset stay consistent across menus and quick actions.
- Reuse operational-list helpers for five-row defaults and normalized customer/order searches across operational lists and pickers; filtered results must remain uncapped.
- Use warranties.order_number for the public number and retain warranties.code as the unique authenticity identifier; different organizations can have the same OS number.
- Persist service-order edits through edit_service_order so equipment, totals and existing financial income update atomically.
- Store order photos in private storage with organization/order-scoped metadata and refresh signed URLs when opening documents to preserve confidentiality and printable access.
- Issue immutable quote snapshots through authenticated RPCs and accept decisions through random expiring capability tokens with locked transactional order validation to avoid approving changed amounts.
- Share paper-size settings across OS and warranty printing so standard and thermal printers use the same document content.
- Generate shareable order and warranty PDFs on demand in the browser with private photos; use native file sharing or downloads and recipient-specific WhatsApp notices, never claim wa.me attaches files or confirms delivery.
- Derive the public SVG favicon from the login's wrench icon and reference it in the root head so the site icon matches the product identity.
- Send purchase and renewal confirmations only from the verified Stripe settlement handler after payment processing, using managed email and a payment-scoped idempotency key; replayed database events can retry failed email without extending access again.
- Google and Meta purchase measurement use capability/auth-scoped checkout receipts verified against paid live Stripe invoices or lifetime PaymentIntents; region and current opt-out gates run before tag loading and event sending, and payment-scoped IDs deduplicate reports without sharing customer identity.
- Share the login presentation between root and legacy auth routes; keep the sales page independent so advertising destinations never become sign-in pages.

- Represent lifetime periods with PostgreSQL infinity, never a distant expiry date; preserve event-bound refunds and service-role-only entitlement writes.
- Derive seasonal December messaging from the shared UTC calendar helper, without changing checkout prices; this prevents stale seasonal claims in January.
- Share lifetime reference-price presentation across sales, purchase and preview screens; distinguish a planned normal price from historical pricing to avoid unverified discount claims.
- Lifetime checkout restricts methods to card (incl. Google/Apple Pay wallets) and Pix; owner chose exactly these.
- Share checkout wallet/phone options across purchase paths to keep Link disabled consistently without removing card wallets.
- Public order tracking uses one random capability token per order (order_tracking_links) read via read_order_tracking, exposing only company, OS number, device and status stage; never customer personal data.
- Keep warranty source selection separate from the viewed order and resolve fixed selections through the shared list helper; this prevents stale or changed OS links in contextual issuance.

