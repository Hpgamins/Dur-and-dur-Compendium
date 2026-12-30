---
obsidianUIMode: preview
---

> [!NOTE]
> `Zoom-map` is the mapping standard in this vault.
> Use this as the starting point for regional, hub, dungeon, or point-of-interest maps.

```zoommap
image: 5-Resources/z_Assets/Placeholder Images/MapPlaceholder.png
# markers is optional; defaults to <image>.markers.json
# markers: 5-Resources/z_Assets/Placeholder Images/MapPlaceholder.png.markers.json

minZoom: 0.25
maxZoom: 8

height: 800px
width: 100%
resizable: true
resizeHandle: native
render: dom

responsive: false

align: right
wrap: false
```
- Replace `image` with the real map file path.
- Keep the image path as a normal path string, not a wiki-link.
- Add a `.markers.json` file if you want pins, labels, or linked locations.
- Set `responsive: true` if you want the map to always fit the note width.
- Use `align` and `wrap` when you want text to sit alongside the map.
