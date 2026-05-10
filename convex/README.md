# Convex Workflows

Convex coordinates Deck Designer's long-running AI work. Supabase remains the system of record for user-owned product data; Convex stores workflow execution state and writes durable results back to Supabase.

Start local Convex development with:

```bash
npm run convex:dev
```

The first run prompts for Convex authentication and creates the local Convex deployment settings. After that, set `NEXT_PUBLIC_CONVEX_URL` in `.env.local` from the Convex dashboard or CLI output.
