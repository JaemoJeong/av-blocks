# prediction-chips

GT vs prediction badges. Color-coded chips for quick visual diff between baselines / model variants / GT.

## Copy

```bash
curl -O https://raw.githubusercontent.com/<you>/av-blocks/main/blocks/prediction-chips/component.html
```

## Use

```html
<div id="my-chips"></div>
<script src="prediction-chips/component.html"></script>
<script>
  avbPredictionChips({
    title: "Video XYZ — baseline vs new model",
    gt: { visual: ["Speech"], audio: ["Speech", "Cheering"] },   // or just ["Speech", ...]
    predictions: [
      {
        source: "baseline",
        items: [
          { label: "speech",   start: 0, end: 4, score: 0.85 },
          { label: "clapping", start: 0, end: 6, score: 0.72 }
        ]
      },
      {
        source: "merged",
        items: []     // → renders MISS chip
      }
    ],
    gtCompareMode: "any"    // "any" | "all" | "exact"
  }, "my-chips");
</script>
```

## Color scheme

| status | meaning | color |
|---|---|---|
| `hit` | predicted label is in GT | green |
| `wrong` | predicted but not in GT (false positive) | red |
| `lower` | hit but with lower confidence than baseline | yellow |
| `miss` | nothing predicted (no items) | gray |

Status auto-detected from `gt + label`, or override per-item with `status` field.

## GT variants

- **Single list** `gt: ["Speech", "Cat"]` — flat chips, sky-blue color
- **Modality split** `gt: { visual: [...], audio: [...] }` — V/A separated chips (green/blue)

## Real use cases

- Comparing two checkpoint predictions on the same video
- Showing baseline vs ablation per video
- Visualizing GT vs (audio-branch, visual-branch, combined-branch) predictions
- LLP videos where audio GT and visual GT differ

## License MIT
