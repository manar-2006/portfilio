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

## Portfolio architecture
- Keep all editable portfolio facts and media references in `src/data/portfolio.ts`; sections read this data so content can change without rewriting the presentation.
- Use the index route for the explicitly requested single scrolling portfolio; section anchors remain in-page navigation, not separate pages.
- Store uploaded portrait and certificate media as Lovable asset pointers, including PDF copies; this keeps binaries outside the repository.
- Use Radix-backed design-system dialogs and tabs for accessible focus, keyboard navigation, and modal scroll locking.
- Contact currently uses an encoded mailto fallback, never a delivery-success claim; future server delivery belongs in a TanStack Start server function, not an Edge Function.
- Render document categories in the dedicated certificates module with independent data arrays; this prevents professional records from being counted as course certificates.
- Preview PDF documents through stored page thumbnails and link to the original file only after media availability checks; this avoids unreliable embedded PDF behavior on mobile.
- Derive the All Skills list from category data with duplicate names removed; this keeps the overview synchronized with editable specialization lists.
- Use the shared hydration-safe reduced-motion hook for portfolio animation decisions; identical first-render values prevent server/client attribute mismatches.
- Render language cards from numeric proficiency data in the dedicated languages module; viewport-triggered progress animations keep editable values separate from presentation.
