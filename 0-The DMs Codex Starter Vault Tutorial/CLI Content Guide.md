---
obsidianUIMode: preview
---
# CLI Content Guide

The [TTRPG Convert CLI](https://github.com/ebullient/ttrpg-convert-cli) converts supported JSON into linked Markdown. Import only content you own and are permitted to use. A converter's open-source licence does not grant rights to the books, images or other input data.

## First Import On Windows

1. Back up your vault. Keep your converter, source data and generated staging folder outside the vault.
2. Follow the project's [Windows instructions](https://github.com/ebullient/ttrpg-convert-cli/blob/main/README-WINDOWS.md) to download the current compatible Windows package and matching examples package from its releases. Extract both as instructed.
3. Open a terminal in the converter's `bin` folder and check it with `./ttrpg-convert --version` and `./ttrpg-convert --help`.
4. Prepare your authorised source JSON using the upstream instructions. Check supported data versions before conversion.
5. Create `dm-sources.json` using the [configuration guide](https://github.com/ebullient/ttrpg-convert-cli/blob/main/docs/configuration.md). Choose only the book/adventure/reference identifiers you need, using its source map. Remove unused empty homebrew entries and duplicate identifiers.
6. Set both `paths.rules` and `paths.compendium` to `3-Mechanics/CLI`. These are relative to the output root.
7. Generate into a separate folder, for example `./ttrpg-convert --index -o generated -c dm-sources.json`. Supply any required input path according to your version's help and source-data layout.
8. Review the log, selected-source index and the files under `generated/3-Mechanics/CLI`. Check a few spells, items and creatures before copying anything.
9. Compare that generated CLI tree with your vault's CLI tree. Copy only reviewed CLI changes to `3-Mechanics/CLI`, preserving vault-authored indexes you maintain separately.
10. Reopen a reference browser and test a few links in Obsidian.

The executable and source directories must exist before these examples can run. This guide does not download input books or run an import for you. See upstream help if your installed release uses different options.

## Updating Later

Keep the working configuration and examples with your converter. Regenerate outside the vault, compare the result and merge only the intended reference changes. Review removals deliberately; copying new output does not necessarily remove old files.

Keep your own edits in `2-World` or the toolkit. A CLI update can overwrite edits inside generated notes. Resource templates under `5-Resources/z_Templates` are separate from CLI conversion templates; the CLI should not target `5-Resources`.

Homebrew updates enter the same generated reference library after you add the authorised JSON path to your configuration. Dynamic browsers may list matching imported entries after metadata refresh; hand-written lists need their own update. See [[Reference Browsers|Reference Browsers]].

Reference instructions checked 6 November 2026. Use the linked upstream pages for version-specific changes.
