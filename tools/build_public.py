"""
build_public.py — static-export the Vibe Finder for public hosting.

Snapshots every read-only API response the local picker_server (port 8766)
produces into flat JSON files under Travel/vibefinder-public/data/, and copies
the self-hosted vendor libs. The hardened public HTML pages (built separately)
fetch these static files instead of the live /api/* endpoints, so the site runs
with NO Python server and NO vault access.

Run the local server first (start_picker_server.vbs), then:
    py scripts/build_public.py

Idempotent — safe to re-run; overwrites data/.
Default weights only (public v1 marks the weight sliders "coming soon"), so no
?w= combinations are snapshotted.
"""
import json, os, sys, shutil, urllib.request, urllib.parse

BASE = "http://localhost:8766"
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)                      # Travel/
OUT  = os.path.join(ROOT, "vibefinder-public")
DATA = os.path.join(OUT, "data")

def get(path):
    url = BASE + path
    with urllib.request.urlopen(url, timeout=60) as r:
        return json.load(r)

def write(relpath, obj):
    p = os.path.join(DATA, relpath)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    return os.path.getsize(p)

def main():
    # sanity: server up?
    try:
        get("/api/health")
    except Exception as e:
        print("ERROR: local server not reachable at", BASE, "-", e)
        print("Start it with start_picker_server.vbs first.")
        sys.exit(1)

    os.makedirs(DATA, exist_ok=True)

    # 1) year winners (globe/timeline strip)
    write("year_winners.json", get("/api/year-winners"))
    print("year_winners.json")

    # 2) rankings per month (default weights) + collect the slug list
    slugs = []
    for m in range(1, 13):
        d = get(f"/api/countries?month={m}")
        write(f"countries/month_{m}.json", d)
        if m == 1:
            slugs = [c["slug"] for c in d.get("countries", [])]
    print(f"countries/month_1..12.json  ({len(slugs)} countries)")

    # 3) per-country detail + spots + trips
    n_spots = n_trips = 0
    for slug in slugs:
        try:
            write(f"country/{slug}.json", get(f"/api/country/{slug}"))
        except Exception as e:
            print("  ! country detail failed", slug, e)
        # spots (map pins) — many countries are empty; keep the file anyway (drives "coming soon")
        try:
            sp = get(f"/api/spots?country={urllib.parse.quote(slug)}")
            write(f"spots/{slug}.json", sp)
            if sp.get("counts", {}).get("total"): n_spots += 1
        except Exception as e:
            print("  ! spots failed", slug, e)
        # trips list + each trip file
        try:
            tr = get(f"/api/trips?country={urllib.parse.quote(slug)}")
            write(f"trips/{slug}.json", tr)
            for t in (tr.get("trips") or []):
                fn = t.get("file")
                if fn:
                    write(f"trip/{fn}", get(f"/api/trip?file={urllib.parse.quote(fn)}"))
                    n_trips += 1
        except Exception as e:
            print("  ! trips failed", slug, e)
    print(f"country/*.json, spots/*.json ({n_spots} with pins), trip files ({n_trips})")

    # 4) vendor libs (self-hosted leaflet / markercluster / globe + earth textures)
    src_vendor = os.path.join(ROOT, "vendor")
    dst_vendor = os.path.join(OUT, "vendor")
    if os.path.isdir(src_vendor):
        if os.path.isdir(dst_vendor): shutil.rmtree(dst_vendor)
        shutil.copytree(src_vendor, dst_vendor)
        print("vendor/ copied")

    print("\nDONE ->", OUT)
    print("Next: hardened public HTML pages fetch data/ instead of /api/*.")

if __name__ == "__main__":
    main()
