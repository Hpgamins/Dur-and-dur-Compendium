const sourcePath = dv.currentFilePath;
const source = app.vault.getAbstractFileByPath(sourcePath);
const meta = source ? app.metadataCache.getFileCache(source)?.frontmatter ?? {} : {};
const raw = meta[input?.field ?? "reference_image"];
let target = String(Array.isArray(raw) ? raw[0] ?? "" : raw ?? "").trim();
if (target.startsWith("!")) target = target.slice(1);
if (target.startsWith("[[")) target = target.slice(2).split("]]")[0];
target = target.split("|")[0].trim();
if (!target) {
  dv.paragraph("Add a local image path to the image property when you have suitable artwork.");
} else {
  const file = app.metadataCache.getFirstLinkpathDest(target, sourcePath);
  if (file) {
    const img = dv.container.createEl("img", {attr: {src:app.vault.getResourcePath(file),alt:file.basename}});
    img.style.maxWidth = "100%";
    img.style.height = "auto";
  } else dv.paragraph("Image not found: " + target);
}
