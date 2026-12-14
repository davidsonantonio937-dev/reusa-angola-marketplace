<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## REUSA AO product boundary

- Treat the escrow, payment receipt checks, identity checks, SMS and administrative workflow as an explicitly non-financial demo until independently verified payment and identity providers are connected; buyer and seller release-code transitions must not bypass the server/database authorization function.
- Keep presentation-only actors and sample transaction state client-side; never use demo actors for backend writes or store buyer release codes, so demonstrations cannot grant real permissions or expose the code across reloads.

## Master specification architecture
- Keep client-safe publication, reputation and fee rules in `src/lib/reusa-rules.ts`, with rule-level tests, so UI validation matches stored-data requirements.
- Real listings and their files belong in Lovable Cloud; only explicitly labelled demo listings may use browser persistence, so real sellers survive reloads and devices.
- User-owned listing operations must use stable account IDs and await the database response before announcing success; names never authorize ownership.
- `activate_marketplace_profile` may grant only buyer/seller capabilities to existing marketplace members; agent/admin privileges never come from a profile switch.
- Preparation and custody demo components live in `src/components/reusa/trust-panels.tsx` and never approve real identities or release funds.
- The authoritative product briefing is retained in `.lovable/specs/reusa-master.md`; pending integrations are tracked separately rather than represented as completed features.
