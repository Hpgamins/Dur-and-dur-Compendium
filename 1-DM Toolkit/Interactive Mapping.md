---
obsidianUIMode: preview
---
# Interactive Mapping

This vault uses [Zoom-map](https://github.com/Jareika/zoom-map). Start with [[2-World/02-Hubs/Baldur's Gate|Baldur's Gate]] or [[The Sword Coast|The Sword Coast]] to see the existing image and markers together.

## Make A Map

1. Create a Region, Hub, Place or Point of Interest from its template.
2. Put your image in `5-Resources/z_Assets/Maps`.
3. In the note's `zoommap` block, replace the placeholder with the exact vault-relative image path, including its extension.
4. Set `markers:` to a marker file for that map. Keep `wrap: false`.
5. Use Zoom-map's map context menu to place and edit a marker. Choose an icon, link it to an existing campaign note and test that link.
6. Reopen the note to confirm the pins were saved.

```yaml
image: 5-Resources/z_Assets/Maps/My Map.webp
markers: 5-Resources/z_Assets/Maps/My Map.webp.markers.json
height: 600px
width: 100%
wrap: false
```

Put those lines inside a `zoommap` code block. The filename is an example; substitute a real image before using it.

## Keep Existing Pins

The Baldur's Gate example intentionally uses `BaldursGate.webp` with `BaldursGate.jpg.markers.json`: the older marker filename contains the established pins. Do not switch it to the empty WebP marker file just because the image extension changed. Two notes can intentionally share a marker file, but a new unrelated map should not.

If an image is missing, check the full path first. If pins disappear, check the `markers:` path before recreating them. Back up marker JSON before replacing it. Map labels can refer to wiki locations that you have not adopted into campaign canon.

Zoom-map's icon resources live under `5-Resources/ZoomMap`. Existing map IDs, layers and coordinates are retained by this starter update.

## Optional Online Atlas

[AideDD's online atlas](https://www.aidedd.org/atlas/index.php?map=R&l=1) is an external reference. You can open it in your browser or through the supplied Custom Frames configuration. It is separate from your saved local maps and markers.
