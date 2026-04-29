# gt-modality-badges

Compact V/A modality-separated GT badges for inline use (tables, video lists, headers).

Color coding:
- **V** (visual only) → green
- **A** (audio only) → blue
- **AV** (both) → purple

## Copy

```bash
curl -O https://raw.githubusercontent.com/<you>/av-blocks/main/blocks/gt-modality-badges/component.html
```

## Use

```html
<div id="my-badges"></div>
<script src="gt-modality-badges/component.html"></script>
<script>
  avbGtModalityBadges({
    visual: { "Speech": [[0,2],[3,4]] },
    audio:  { "Baby_cry_infant_cry": [[0,10]], "Speech": [[0,2],[3,4]] }
  }, "my-badges");
</script>
```

Or simpler (no intervals):

```js
avbGtModalityBadges({
  visual: ["Cat"],
  audio:  ["Cat", "Speech"]
}, "my-badges");
// → renders: [V: Cat] [AV: Cat] [A: Speech]
```

## Options

```ts
{
  visual?: string[] | { [label: string]: [number, number][] },
  audio?:  string[] | { [label: string]: [number, number][] },
  compact?: boolean   // hides intervals
}
```

## When to use

- Inline in a video list / per-class report header
- Adjacent to per-class metrics in a table
- Quick "what's the actual GT here" glance, separated by modality
- Highlighting V_only / A_only / AV cases at a glance

## License MIT
