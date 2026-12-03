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

## Project rules

- Keep catalog entries, categories and the color registry in the browser-safe static product module, with display logic (price, buy links, specs, search) as helpers there, so adding a product never touches components; render product links with TanStack Router; the cart (client-side, persisted locally) checks out via Mercado Pago Checkout Pro from a server function that re-prices items from the catalog (token in the MERCADOPAGO_ACCESS_TOKEN secret), with WhatsApp as fallback; the site never handles card data itself.
- Use the shared Button for action controls and semantic CSS tokens for styling, so accessibility and theming remain consistent.
- Mount AuthProvider inside QueryClientProvider at the root and send the cart to the protected checkout route, so login and delivery details precede payment.

- Represent random and individually chosen Mokis as separate catalog products with shared price constants, so the existing cart and server-side repricing preserve the exact purchase mode without assigning a random model in the browser.
- Keep collection descriptions and examples in the static catalog, render collection pages with shared components, and use dedicated content routes so each product line has a direct URL and its own metadata.
- Concept products marked inquiryOnly cannot enter the cart; inquiries use the official WhatsApp until a real offer is configured.
- Shipping is quoted from the regional table in src/lib/shipping.ts and recomputed on the server at checkout, added as a line to the Mercado Pago preference, so the browser never sets the freight price.
