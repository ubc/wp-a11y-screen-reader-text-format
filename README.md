# WP A11y Screen Reader Text Format

Adds a **Visually Hidden Text** format to the rich-text toolbar in the block editor. Text with this format is hidden visually on the site but still read by screen readers and other assistive technologies, for example to add context to a link ("Read more<span> about our workshops</span>").

## Features

- **Toolbar option:** "Visually Hidden Text" (eye icon) in the rich-text formatting menu of text blocks such as Paragraph and Heading.
- **Visible while editing:** in the editor, hidden text has a light-blue background and an outline. When its block is selected or hovered, an eye marker appears at the end of the hidden text. Screen reader users hear "Start/End Visually Hidden Text" around it in the editor.
- **Hidden on the site:** on the front end it uses the standard visually-hidden technique (clipped to 1×1 pixel, out of the layout), so it's invisible but still announced.

## Requirements

- WordPress 6.5 or later.
- PHP 8.2 or later.
- The editor's end-of-text marker uses CSS anchor positioning. In browsers without it the marker doesn't appear; the background and outline still do.

## Installation

1. Copy or clone the `wp-a11y-screen-reader-text-format` folder into `/wp-content/plugins/`.
2. Activate **WP A11y Screen Reader Text Format** on the **Plugins** screen.

## Usage

1. In the block editor, select some text in a Paragraph, Heading or other text block.
2. In the block toolbar, open the **More** (down-arrow) menu of formatting options.
3. Choose **Visually Hidden Text**. Choose it again to remove the format.

## No build step

There is no `package.json`, `node_modules` or `build/` folder. **Edit the files in `assets/` directly**; WordPress loads them as they are. Each file is enqueued with its modification time as its version, so browsers fetch a changed file automatically.

## Files

| File | Runs | Purpose |
|---|---|---|
| `wp-a11y-screen-reader-text-format.php` | Server | Loads the two assets |
| `assets/editor.js` | Editor (main window) | Registers the format and its toolbar button |
| `assets/style.css` | Editor content iframe **and** site | Editor indicators, and the visually-hidden styles on the site |

## How it works

### PHP: `wp-a11y-screen-reader-text-format.php`

Namespace `UBC\LTIC\A11y\ScreenReaderTextFormat`.

| Function | Hook | Loads |
|---|---|---|
| `enqueue_block_editor_assets()` | `enqueue_block_editor_assets` | `assets/editor.js`, with dependencies `wp-rich-text`, `wp-block-editor`, `wp-element`, `wp-i18n`, and its translations (`wp_set_script_translations()`) |
| `enqueue_block_assets()` | `enqueue_block_assets` | `assets/style.css`, on the site and inside the editor's content iframe |
| `asset_version( $path )` | – | A file's modification time, used as its version (`false` if missing, in which case nothing is enqueued) |

### Editor: `assets/editor.js`

Plain JavaScript using the `wp.*` globals (no JSX, no `import`). It calls `wp.richText.registerFormatType()` with:

| Setting | Value |
|---|---|
| Name | `wp-a11y/screen-reader-text` |
| Title | "Visually Hidden Text" (translatable, text domain `wp-a11y-screen-reader-text-format`) |
| Markup | `<span class="wp-a11y-visually-hidden">…</span>` |
| Button | `RichTextToolbarButton` with the `visibility` (eye) icon; `toggleFormat()` adds or removes the format |

The format is saved in the post content as that `<span>`. If the plugin is deactivated, the text stays in the content but is no longer hidden.

### Styles: `assets/style.css`

The same stylesheet serves two contexts, told apart by selectors:

- **Editor** (`:is(.editor-styles-wrapper, .block-editor-iframe__html) …`): light-blue background and an outline; `::before`/`::after` with empty visible content and alternative text ("Start/End Visually Hidden Text") for screen readers; while the block is selected or hovered, `::after` shows a Dashicons eye anchored to the end of the text with CSS anchor positioning (`anchor-name` / `position-anchor`).
- **Site** (`body:not(:is(.wp-admin, .block-editor-iframe__body)) …`): the visually-hidden technique (`position: absolute`, `clip-path: inset(50%)`, 1×1 px, `white-space: nowrap`).

Both selectors match `.wp-a11y-visually-hidden` (what the format outputs) **and** `.wp-a11y-screen-reader-text` (an earlier class name, kept so existing content stays hidden).

## Contracts

| Contract | Notes |
|---|---|
| The classes `.wp-a11y-visually-hidden` / `.wp-a11y-screen-reader-text` | Saved in post content. Renaming them would un-hide existing content; add new names alongside instead. |
| The format name `wp-a11y/screen-reader-text` | Used by the editor to recognise existing formatted text. Don't change it. |
| Editor vs site selectors | Rely on core's editor classes (`.editor-styles-wrapper`, `.block-editor-iframe__html`, `.block-editor-iframe__body`, `.wp-admin`). |

## Common tasks

- **Change the toolbar label:** `TITLE` in `assets/editor.js` (keep it in `__()` for translation).
- **Change how hidden text looks in the editor:** the editor rules at the top of `assets/style.css`. Keep text contrast at 4.5:1 or more against the background (currently black on `#add8e6`, 13.7:1).
- **Add a script dependency:** if `editor.js` starts using another `wp.*` package, add it to the dependency array in `enqueue_block_editor_assets()`.

## Testing checklist

- [ ] The option appears in the formatting menu of text blocks, toggles on and off, and survives a save and reload.
- [ ] In the editor, formatted text has the light-blue background; the eye marker shows when the block is selected.
- [ ] On the site, the text is invisible, takes no space, and is read by a screen reader in the right place.
- [ ] Older content using `.wp-a11y-screen-reader-text` is still hidden on the site.

## License

GPL-2.0-or-later.
