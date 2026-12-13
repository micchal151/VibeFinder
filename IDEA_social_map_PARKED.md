# PARKED IDEA — Vibe Finder social map layer (2026-09-14)

Status: **exploring only. Do not build until the gate below passes.**

## The idea
- Personal layer: custom vibe tags (Late Night, Date Night, Quick Bite, High Energy), quick-add via places lookup, notes, standout dishes, vibe rating, Been / Want to Go.
- Sharing: send a pin, a collection, or your whole map (link or handle).
- Friends: toggle friend layers onto your map, browse a friend's profile map.
- Privacy per pin/collection: Public / Friends / Private.
- Overlap badge when friends saved the same spot; "Added via [friend]" attribution.

## What already exists
Been/Want marks (★/✓), directions, filters, "Your list" view — all per-visitor localStorage.

## Staged plan
1. **Stage 1 (static-compatible):** tags + notes + standout dish on pins; share-my-map via a link that encodes the pins. No accounts.
2. **Gate:** 5+ people who aren't Michael actually share a map.
3. **Stage 2 (only if gate passes):** accounts + database (e.g. Supabase): users, pins, collections, friendships, visibility. Then friend layers, overlap, attribution.

## Why parked
As of 2026-09-14 the live site has **zero real users**. Social features are worthless without users, and the space is crowded (Beli, Corner, Mapstr, Google Maps lists). The bottleneck is distribution, not features.
