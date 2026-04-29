# frame-strip-player

Video player + per-second frame strip with active/background coloring + GT/pred overlays.

Used everywhere you need to inspect "what does this model see at each second?"

## Copy

```bash
curl -O https://raw.githubusercontent.com/<you>/av-blocks/main/blocks/frame-strip-player/component.html
```

Or copy `component.html` from this folder.

## Use

```html
<!-- in your report.html -->
<!--#include file="frame-strip-player/component.html" -->

<script>
  avbFramePlayer([
    {
      vid: "0iaK9Evi2_U",
      videoUrl: "videos/0iaK9Evi2_U.mp4",
      frameUrl: (sec) => `frames/0iaK9Evi2_U/${sec}s.jpg`,
      durationSec: 10,
      meta: { dataset: "AVE", class: "cat" },
      ranges: [
        { start: 0, end: 3, kind: "bg",     label: "background" },
        { start: 3, end: 7, kind: "active", label: "GT cat" },
        { start: 7, end: 10, kind: "bg",    label: "background" }
      ],
      note: "AVE annotates only AV-aligned segments. Background ≠ no cat visible."
    }
  ]);
</script>
```

## Data schema

```ts
type Case = {
  vid: string                                              // video id (display)
  videoUrl: string                                         // .mp4 path
  frameUrl: (sec: number) => string                        // function returning frame img path
  durationSec?: number                                     // default 10
  meta?: { [k: string]: string }                           // header tags
  ranges?: Array<{
    start: number
    end: number                                            // [start, end), exclusive end
    kind: "active" | "bg" | "gt" | "pred" | "hit" | "miss"
    label?: string                                         // optional shown text
  }>
  perSecLabels?: { [sec: number]: string }                 // override per-frame chip text
  note?: string                                            // small footer note
}
```

## Color coding

| kind | meaning | border / chip |
|---|---|---|
| `active` / `hit` / `gt` | GT-active or correct prediction | green |
| `pred` | prediction-only (not in GT) | yellow |
| `bg` / `miss` | background or missed | red |

Multiple ranges can overlap in time; **first match wins** per second.

## Frame extraction (helper)

If you don't have frames yet, extract with ffmpeg:

```bash
mkdir -p frames/myvideo
for t in 0 1 2 3 4 5 6 7 8 9; do
  ffmpeg -y -loglevel error -ss ${t}.5 -i myvideo.mp4 \
    -vframes 1 -vf "scale=320:-1" frames/myvideo/${t}s.jpg
done
```

## Real examples

- AVE partial segment inspection: video + GT-active vs background frames
- LLP per-class failure: video + GT vs prediction overlap
- Multi-experiment comparison: same video across N model variants

See `examples/` in the repo root.

## License

MIT
