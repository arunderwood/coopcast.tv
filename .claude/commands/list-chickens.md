---
description: List all chickens in the flock
argument-hint: "[all|flock|deceased|rehomed]"
---

🐔 Use the **chicken-genealogist** subagent to list chickens in the flock.

Filter: $ARGUMENTS (defaults to "all" if not specified)

The subagent should:
1. Parse `frontend/data/chickens.ged` to extract all chicken records
2. Apply the requested filter:
   - "all" or empty: show all chickens
   - "flock" (or "living"): show only chickens in the flock (no DEAT or _REHOMED record)
   - "deceased": show only deceased chickens (has DEAT record)
   - "rehomed": show only rehomed chickens (has _REHOMED record; current status unknown)
3. Display a formatted table with:
   - ID (@I##@)
   - Name
   - Gender (🐓 for roosters, 🐔 for hens)
   - Birth Date
   - Status (In the flock, 🏡 rehomed with date, or † with death date)
   - Family relationships (parents, spouse, children)
4. Show summary statistics:
   - Total count
   - In the flock count
   - Deceased count
   - Rehomed count
   - Number of families
