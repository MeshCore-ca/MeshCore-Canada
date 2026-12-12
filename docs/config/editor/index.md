---
title: Update a MeshMapper region
description: Request an IATA zone change in MeshMapper, or download drafts saved in the former census-cell editor.
audience:
  - region-maintainer
task: update-meshmapper-region
scope: canada-baseline
status: verified
owner: region-maintainers
last_reviewed: 2026-09-24
review_by: 2027-03-24
evidence: tests/editor/legacy-draft-export.test.mjs
page_modules:
  - assets/regions/modules/legacy-draft-export.js?v=20260924-1
---

# Region changes now use MeshMapper

MeshCore Canada's map and setup tool use the same IATA zones as MeshMapper.
Request new zones or boundary changes there so both tools stay consistent.
The former census-cell editor is retired.

For Laval and the Laurentides, [check the exact site](../map.md). The old
`mtl` and `laur` census labels do not map to separate IATA zones.
If two zones overlap, check with nearby operators before choosing a scope.

For the [MeshCore Canada starter regions](../guide.md#starter-regions),
[send a community proposal](../../submit-idea.md). These additions are labelled
separately and do not change MeshMapper's published zones.

[Open MeshMapper](https://meshmapper.net/){ .md-button .md-button--primary }
[Find your zone](../map.md){ .md-button }

## Saved drafts

If you used the old editor, you can download its drafts from this browser.
Nothing is uploaded or deleted. Treat them as reference material, not approved
MeshMapper boundaries.

<button type="button" class="md-button" data-legacy-draft-export>Download saved drafts</button>
<p data-legacy-draft-status role="status" aria-live="polite"></p>

## Community listings

To change a community's contacts or description, [send a community update](../../submit-idea.md).
That form still works independently of region boundaries.

[How repeaters work](../guide.md) explains scopes and regions.
