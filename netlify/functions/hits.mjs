// Visitor counter for the "Visits" window.
//   GET  /api/hits  -> { count }            (read only)
//   POST /api/hits  -> { count }            (adds one, returns the new total)
// The page POSTs once per browser session and GETs otherwise, so a refresh
// doesn't count twice. Stored in Netlify Blobs (site-scoped key/value store).
import { getStore } from "@netlify/blobs";

const KEY = "total";

export default async (req) => {
  const store = getStore({ name: "visitor-counter", consistency: "strong" });

  if (req.method === "POST") {
    // Optimistic increment: retry if another visit wrote in between.
    for (let attempt = 0; attempt < 5; attempt++) {
      const current = await store.getWithMetadata(KEY, { type: "json" });
      const next = (current?.data ?? 0) + 1;
      const opts = current ? { onlyIfMatch: current.etag } : { onlyIfNew: true };
      const { modified } = await store.setJSON(KEY, next, opts);
      if (modified) return Response.json({ count: next }, { headers: noCache });
    }
    return Response.json({ error: "busy" }, { status: 503, headers: noCache });
  }

  if (req.method === "GET") {
    const count = (await store.get(KEY, { type: "json" })) ?? 0;
    return Response.json({ count }, { headers: noCache });
  }

  return new Response("Method not allowed", { status: 405 });
};

const noCache = { "cache-control": "no-store" };

export const config = { path: "/api/hits" };
