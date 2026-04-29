# per-class-table

Sortable per-class metrics table. Click any column header to sort. Built-in macro-avg footer + optional micro-F1 row.

## Copy

```bash
curl -O https://raw.githubusercontent.com/<you>/av-blocks/main/blocks/per-class-table/component.html
```

## Use

```html
<div id="my-table"></div>
<script src="per-class-table/component.html"></script>
<script>
  avbPerClassTable({
    title: "AV2A baseline vs g1.0/a0.45 (per-class F_seg)",
    labels: ["Speech", "Cat", "Dog", ...],
    columns: [
      { key: "base_a", label: "A_base", color: "#fca5a5" },
      { key: "new_a",  label: "A_new",  color: "#6ee7b7" }
    ],
    rows: {
      "Speech": { base_a: 42.7, new_a: 43.7 },
      "Cat":    { base_a: 32.7, new_a: 34.1 }
    },
    microAvg: { base_a: 44.3, new_a: 43.3 },     // optional — adds "Micro F1" footer
    compare:  { columnA: "new_a", columnB: "base_a", deltaLabel: "ΔA" },  // adds delta column
    sortBy: "new_a",
    sortDir: "desc",
    decimals: 1
  }, "my-table");
</script>
```

## Features

- **Click-to-sort** on any column (label or metric)
- **Auto macro-avg** footer (or override with `macroAvg`)
- **Optional micro-F1** footer (e.g. AVVP-style aggregate)
- **Optional delta column** (`compare: { columnA, columnB }`) showing diff between two columns
- **Color-coded delta**: green positive / red negative / gray ±0.05

## Real use cases

- Comparing 2+ model variants per-class
- Showing macro avg vs micro F1 (avoiding the AVVP pitfall where they differ)
- Sorting to find biggest regressions or wins
- Multi-baseline tables (extend `columns` to N)

## License MIT
