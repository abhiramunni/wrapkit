# WrapKit — Paper, Ribbon & Cost, Worked Out Before You Cut

Measure a parcel once and know exactly how much wrapping paper and ribbon to cut, which roll width wastes least, and what wrapping a whole pile of gifts will cost.

**Live:** https://abhiramunni.github.io/wrapkit/

## What it does
- **Wrapping table** — length/width/height (or cylinder diameter) → exact sheet size, ribbon length for cross/band/no ribbon, bow allowance, and per-parcel cost. The parcel and sheet are drawn to relative scale.
- **Presets** — book box, mug box, shoe box, cake box, saree box, bottle.
- **Cutting list** — add every parcel with quantities; totals for paper off the roll, ribbon, tape pieces, tags and total cost, with a copyable shopping summary.
- **Roll widths** — compares 50 / 70 / 100 cm rolls for the current parcel and flags the least-waste option, including turning the sheet sideways.
- **Finishing checklist** — seven steps for crisp corners, persisted on-device.
- **Guides** — sheet formula, diagonal wrapping, invisible tape, curling ribbon, awkward shapes, paper choice.

## The maths
- Box sheet: `2 × (width + height) + overlap` by `length + 2 × height`
- Cylinder sheet: `π × diameter + overlap` by `length + diameter`
- Classic cross ribbon: `2L + 2W + 4H + bow allowance`; single band: `2W + 2H + bow`
- Roll cut: the shorter of the two orientations that fits the roll width; waste is trim area over the piece cut.

Worked example: a 30 × 20 × 10 cm book box needs a 65 × 50 cm sheet, 180 cm of ribbon with a 40 cm bow, and costs about ₹83 at ₹60/m paper, ₹25/m ribbon and an ₹8 tag.

## Tech
One self-contained `index.html` (plus two photos), no backend, no signup. State lives in `localStorage` (`wrapkit_v1`) on your device only. Cinematic ribbon-cross intro with tap-to-skip (quick on return visits) and a 3-step coach.

## QA
38/38 headless jsdom assertions (`qa-test.js`), `node --check` clean, zero uncaught JS errors, no pictographic emoji. Defaults and batch totals hand-verified.

## Licence
MIT — see `LICENSE`.
