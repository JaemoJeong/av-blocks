# similarity-heatmap

Per-(label × second) similarity grid. Color-coded with optional threshold highlight. Drop-in for CLAP/CLIP cosine, normalized scores, or any 2D similarity matrix.

## Copy

```bash
curl -O https://raw.githubusercontent.com/<you>/av-blocks/main/blocks/similarity-heatmap/component.html
```

## Use

```html
<div id="my-hm"></div>
<script src="similarity-heatmap/component.html"></script>
<script>
  avbSimilarityHeatmap({
    title: "CLAP raw cosine, 25 classes × 10 seconds",
    labels: ["Speech", "Cat", ...],
    seconds: [0,1,2,3,4,5,6,7,8,9],
    values: [
      [0.45, 0.32, ...],
      ...
    ],
    threshold: 0.5,                     // cells >= 0.5 get green border + bold
    // OR per-cell threshold (e.g. dynamic threshold from bbse-cosine):
    // thresholdMatrix: [[0.75, 0.72, ...], ...],
    colorScale: "mono",                 // "mono" | "viridis" | "redgreen"
    vmin: 0, vmax: 1,                   // optional, auto-detected
    decimals: 3
  }, "my-hm");
</script>
```

## Features

- **Threshold highlight** — scalar or per-cell matrix; cells above threshold get inset green border + bold text
- **Row max underline** — shows which second/label dominates per row
- **Sticky first column** — long label list scrolls horizontally without losing row labels
- **Tooltip on hover** — exact value + threshold on hover
- **3 color scales**: `mono` (dark blue), `viridis`, `redgreen`

## Real use cases

- AV2A details file → per-class A_Sim with bbse-cosine A_Thr per cell
- CLAP raw cosine of N prompts × 10s for one video (prompt sensitivity)
- CLIP visual cos heatmap across frames
- Anything with `[label][second]` similarity structure

## License MIT
