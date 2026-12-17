# Changelog

All notable changes to the SFL Language Support extension are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.9.1] - 2026-12-17

### Fixed

- Format Document no longer deletes comments. When the formatted text would
  lose a `//` comment, the formatter returns no edits and shows a warning
  once per document: "SFL: formatting was skipped because it would remove
  comments." Format-on-save follows the same rule.
- No more errors on documents that stickyflow.js accepts. Computed values are
  accepted when the document has a `Parameters` block (they are worked out
  against it, as in stickyflow.js). Outside a `Parameters` block, a computed
  value is an error only where it is not inside a `Repeat` or `Template`, at any
  depth. A block that shares its name with a `Style` or `Layout` no longer
  breaks its composition reference. A block without text, kind or asset is no
  longer an error (stickyflow.js renders it).
- A repeated name between canvas blocks is a warning, not an error, as in
  stickyflow.js. A Model, DataSource, Parameters, Symbol or Style may share a
  name with a block without a warning.

## [0.9.0] - 2026-12-17

### Added

- stickyflow.js 0.28.5: the built-in shader programs of `Shader` are offered
  for `program:`, all 46 of them, including the ten added since 0.23.2 (`rain`,
  `snow`, `wind`, `heatGlow`, `focusGrid`, `spectrumBands`, `signalSmear`,
  `prismSmear`, `typewriterLayers`, `depthGlow`). The `program` key has hover
  docs and lists the accepted programs.

### Changed

- Syntax errors come from stickyflow.js 0.28.5 (was 0.23.2).

## [0.8.0] - 2026-11-28

### Added

- stickyflow.js 0.20.6: the block `Terrain` is highlighted, shows in the
  Outline, has hover docs and completes as a keyword.
- `each: row in table` on a `Repeat` is read, formatted and shown in hovers.
- stickyflow.js 0.23: the handlers `onPress`, `onRelease`, `onTap`, `onDrag`,
  `onChange`, `onFocus`, `onBlur`, `onSubmit` and `onTick` are highlighted and
  complete with their docs, also when written as a block (`onTap { ... }`).
  The binding operators `<-`, `<->` and `->` are highlighted.
- stickyflow.js 0.23: the words of the Solid edges (`chamfer`, `fillet`,
  `chamferEdges`, `filletEdges`, `chamferTop`, `chamferBottom`, `filletTop`,
  `filletBottom`), `mirror`, `sequence` on a `Repeat`, `elevation` on a
  `Light`, `writable` and `mode` on a `DataSource`, and the properties of
  `Terrain`, `Facets` and `Sketch` complete and show hover docs.

### Changed

- Syntax errors come from stickyflow.js 0.23.2 (was 0.20.5).
- `shape`, the chart `type` and the component `type` complete from the
  values stickyflow.js exports (`SHAPE_TYPES`, `CHART_TYPES`,
  `componentTypes()`), so a new form is offered without an update here. In a
  `Chart` `type` offers the chart forms, in a `Component` or `Widget` the
  controls.
- The hover of `Symbol` says a Shape is drawn by `symbol:`.

### Fixed

- `shape` offered `ellipse`, which stickyflow.js does not know (it is
  `oval`), and missed most of its forms.
- `type` offered `matrix` and `grid`, which are not chart types, and missed
  `radialBar` and `polarArea`.
- A binding in a `layout` block, as `rotationY: <- arm.angle` on a Mesh, is
  read and kept when a document is formatted. Before, it was a parse error.

## [0.7.0] - 2026-11-17

### Added

- stickyflow.js 0.20: the blocks `Solid`, `Facets`, `Sketch` and the parts
  `Cut`, `Add`, `Keep`, `Rect`, `Circle` and `Outline` are highlighted, show
  in the Outline, have hover docs and complete as keywords. `Solid` and
  `Sketch` are containers.

### Changed

- Syntax errors come from stickyflow.js 0.20.5 (was 0.19.0), so the new
  blocks and properties are accepted.

## [0.6.0] - 2026-11-11

### Added

- SFL 1.8 to 1.11: the blocks `Parameters`, `Scene`, `Mesh`, `Canvas`,
  `Light` and `Ground` are highlighted, show in the Outline, have hover docs
  and complete as keywords. `Scene` and `Canvas` are containers.

### Changed

- Syntax errors come from stickyflow.js 0.19.0 (was 0.12.2), so the new
  blocks and properties are accepted.

## [0.5.0] - 2026-10-31

This section collects everything since 0.1.1. Versions 0.2.0 to 0.4.0 were
published from packaged .vsix files without a section of their own.

### Added

- The block `Image`: highlighting, completion, hover docs, outline and go-to-definition.
- SFL 1.7: the block `Screen`, a container, with the same support.
- `Component`, the name stickyflow.js uses for `Widget` since 0.5, with the
  same support. `Widget` still works.
- A test that fails when the block keywords of the language server differ
  from `NAMED_BLOCK_KINDS` in stickyflow.js.

- SFL 1.6: the `Repeat`, `Template`, `Use` and `Dimension` blocks are
  highlighted, show in the Outline, have hover docs and complete as
  keywords, along with the properties of a Repeat (`columns`, `rows`,
  `count`, `step`, `origin`, `seed`, `jitter`, `chance`, `where`), of a Use
  (`at`, `seed`) and of a Dimension (`start`, `end`, `offset`, `unit`).
  Computed values (`position: col * 25, row * 12`) are read as such.
- After `Use oak :` completion offers the document's Templates, and hover,
  go-to-definition and rename work on that Template name.
- Errors for what stickyflow.js rejects when it expands a document: a
  computed value outside a Repeat or Template, a Repeat inside a Repeat or a
  Template, a Use that names no Template or one that doesn't exist, and two
  Templates of the same name.

### Changed

- The new flat violet StickyFlow logo, the same as stickyflow.org, replaces
  the blue-to-purple one as the extension icon and the `.sfl` file icon.

- `.sfl` files get the StickyFlow logo as their file icon as soon as the
  extension is installed, in whatever file icon theme you use. It's a
  language icon now, so no other icons change.

- Syntax errors come from the parser in stickyflow.js (`stickyflow` 0.12.2 from
  npm), the same one the renderer and the StickyFlow-Web Playground use.
  Documents that render no longer show false errors such as
  `unknown block kind 'Text'`.
- Format Document uses stickyflow.js's `canonicalize()`, so it can't drop
  anything the extension's own parser copy doesn't know yet.

### Fixed

- A Link to a block that a Repeat or a Use makes (`win_3`, `oak_trunk`) no
  longer shows "endpoint does not resolve", and two Repeats or Templates may
  hold blocks of the same name.
- A Shape that gets its `shape` from a local `style { }`, or sits in a
  Repeat or Template, no longer shows the false error "needs at least one of
  text, kind, or asset".
- A Shape that gets its `shape` or `kind` only from its Style (`Shape s : Face`
  with `shape: circle` in Face) no longer shows the false error "needs at
  least one of text, kind, or asset".
- Applying a style template adds the yes/no branch circles also when the
  decision links live at Model level and the shapes sit in a Container. The
  circle goes into the shapes' block, right after the decision.

### Added

- Style template **Poolside**: almond canvas, cinnabar start pill, keppel
  decisions, dim gray end, curved gray lines. It also styles decision, input
  and output.
- Style template **Mint Lemonade**: pale mint canvas, white cards, mint
  start pill, lemonade decisions, verbena end, curved mint lines. It also
  styles decision, input and output.
- The extension's parser copy (used for hover, rename, go-to-definition,
  outline and reference checks) knows stickyflow.js 0.3: `Text`, `Widget`,
  `Shader` and `DataSource` blocks, bindings (`key: <- expr`, `<->`, `->`),
  handlers (`onTap: target <- expr` or `onTap { … }`), `fields { }` and
  `data { }` (series with or without the `Series` keyword). Hover docs,
  outline and highlighting cover the new kinds.

### Removed

- The "SFL File Icons" file icon theme. It replaced your whole icon set to
  show one icon; the language icon above does that without touching the
  rest.
- `Table`, `Columns`, `Column`, `Rows`, `Row` and `Footer`, which stickyflow.js
  removed. They are reported with a message that says so.
  `Container name { kind: table … }` is still an ordinary Container.

## [0.1.1] - 2026-10-17

### Changed

- Published as **StickyFlow SFL** under the `StickyFlowLab` publisher. The README
  links to the Marketplace and uses the new names.
- New README banner, matching the artwork on stickyflow.org.

## [0.1.0] - 2026-10-17

First release on the VS Code Marketplace.

### Added

- Language registration for `.sfl` files: comments, bracket matching,
  indent-on-`{` (`language-configuration.json`).
- TextMate syntax highlighting (`syntaxes/sfl.tmLanguage.json`) for SFL 1.2 —
  block headers, composition lists (`: Ref & Ref`), `layout {}` / `style {}`
  sub-blocks, strings (incl. `"""…"""`), numbers, property keys, comments.
- Colors pinned to match the in-app SFL editor's dark palette via
  `configurationDefaults`, regardless of the active VS Code theme.
- A language server (`src/server/`) built on a ported, range-extended copy of
  the frontend's SFL lexer/parser/resolver/emitter, providing:
  - Diagnostics (parse errors, unresolved references, duplicate names,
    style/layout-inheritance cycles, invalid Group/Layout composition).
  - Completion (block keywords, property keys, closed-vocabulary values,
    composition refs, in-scope block names in `from:`/`to:`).
  - Hover, including documentation for block kinds and property keys.
  - Go to Definition.
  - Rename (F2), with identifier/collision validation.
  - Find All References.
  - Outline / document symbols.
- Bundled with the new `vscode-sfl-preview` extension via `extensionPack`, so
  installing this extension also installs the diagram preview.
  - Format Document (canonical serialization).
- Optional file icon theme ("SFL File Icons") showing the StickyFlow logo for
  `.sfl` files.
- `Table` block kind (§12.1a) — parsing, resolution, highlighting, hover
  docs, completion, and outline support, including its `Columns`/`Rows`/
  `Column`/`Row` structure and table-specific `style`/`layout` properties
  (`showHeader`, `headerFill`, `gridColor`, `gridWidth`, `borderStyle`,
  `headerRuleStyle`, `rowHeight`). Added after discovering the extension had
  fallen behind the language: `Table` shipped elsewhere in the repo on
  2026-07-20/25 and this was the first time anyone checked whether the
  extension still matched.
- `Chart` block kind (SFL 1.4 §5.4) and its `Axis` / `Series` / `Rule` child
  kinds — parsing, resolution, highlighting, hover docs, completion, and
  outline support. `Chart` carries its own geometry like a `Container` but a
  fixed schema, so it (like `Table`) opens no resolvable scope; `Axis` /
  `Series` / `Rule` names stay out of the global reference index. Adds the
  chart property vocabulary (`type`, `stacked`, `categories`, `min` / `max` /
  `step`, `unit`, `label`, `values`, `error`, `at`) and the `type:` value
  list (`bar`, `line`, `pie`, `scatter`, …). Real `.sfl` chart files
  previously hit `expected ':'` / `unknown block kind` in the editor while
  rendering fine in the preview (which runs the up-to-date `stickyflow.js`
  parser).
- `Path` (§3.3), `Symbol` / `Port` (§5.5 / §3.5), `Net` (§3.5) and `Footer`
  (§3.6) block kinds — the rest of the SFL 1.4 batch. Brings the ported
  grammar to parity with `stickyflow.js`'s own SFL. `Path` is a freeform
  shape and, like `Entity`, a valid `from:`/`to:` endpoint; `Symbol` / `Port`
  / `Net` / `Footer` are leaves kept out of the global reference index.
  Adds `entity.portName` named-port endpoint resolution — a `Link` endpoint
  whose last segment names a `Port` on the `Symbol` the entity's `shape:`
  points at — plus the `points` / `closed` / `value` / `tension` / `members`
  property vocabulary and hover docs. The `fixtures/sfl-1.4/` staging area is
  gone; its samples moved into `fixtures/valid/` under the zero-error sweep.
- `Shape` block kind, matching stickyflow.js (which now emits `Shape` for new
  canvas objects). `Entity` stays an equivalent alias: both get the same
  highlighting, completion, hover docs, outline entry, required-content check
  and named-port endpoint resolution. Previously a `Shape` block was a parse
  error.
- `Isometric` and `Connection` block kinds, matching stickyflow.js. `Isometric`
  is a leaf canvas object (a 3D box; `size` takes a third depth value) and a
  valid `from:`/`to:` endpoint. `Connection` links two Isometric objects by
  cube face and gets the same required `from`/`to` validation as a `Link`.
  Adds the `fromFace` / `toFace` (with value completion), `labelOffsetX` /
  `labelOffsetY` and `labelBackground` vocabulary, plus highlighting, hover
  docs and outline entries. Previously both were `unknown block kind` errors.

- Style templates: the *SFL: Apply Style Template* command (Night Lime,
  Midnight Violet, Graphite Mono, Paper Navy, Charcoal Pastel, Evergreen
  Ledger, Neon Dispatch, Calm Sage, Ember Noir, Studio Light, Violet
  Circuit, Deep Sea, Prism, Indigo Wire). It writes the template's
  `tpl_*` Style blocks into the file and points every shape, container,
  table, link, isometric object and Connection at them (as their only
  Style reference) and removes local overrides the template sets.
  A block's shape (its own or from the Style it loses) is kept. Start
  nodes (`kind: start`, or without one, shapes a flow starts from) and
  `kind: highlight` shapes get the
  accent style; a template can also style `kind: decision`, `kind: input`,
  `kind: output`, `kind: end`, `kind: note` and the decision outcome nodes
  `kind: yes` / `kind: no` (all templates style end, note and yes/no;
  Charcoal Pastel also decision, input and output; Evergreen Ledger,
  Ember Noir, Studio Light, Violet Circuit, Deep Sea, Prism and Indigo Wire also decision; Neon Dispatch and Calm Sage also decision, input and output). `yes`, `no` and `highlight` are new `kind:` completions with hover docs; they're
  not in the SFL spec yet. Every template also splits each link from a
  decision labelled with a yes or no word into decision -> branch node ->
  target, placing the circle in the gap on the target's center line. `tpl_canvas` carries the canvas color for
  hosts that paint a background. Re-applying replaces the previous template;
  the result is re-parsed before anything is written. The picker's **None**
  entry removes a template: its `tpl_*` Styles and every reference to them
  (branch nodes and removed local properties stay). A block with its own
  Style points at a derived template Style that remembers it (`: ClientN`
  becomes `: tpl_node__ClientN`, `Style tpl_node__ClientN : tpl_node { }`),
  so removing the template restores it, and every block still references
  exactly one Style. Re-applying also converts the `: ClientN & tpl_node`
  references an earlier build wrote (which the resolver flags as "more than
  one Style"). With the SFL Preview
  open, the highlighted entry shows there live; Esc goes back. The inserted
  Styles use the file's own line endings (CRLF files stayed mixed before).

### Changed

- The language server caches the parsed document per version. Diagnostics,
  completion, hover and the outline for the same keystroke now share one
  parse + resolve instead of reparsing for every request.
- `BLOCK_KINDS` is the single list of block keywords; `BlockKind` is derived
  from it. `npm run compile` also runs `check:grammar`, which fails when the
  TextMate grammar doesn't highlight a kind from that list.

### Fixed

- Table schema keywords (`Columns`, `Column`, `Rows`, `Row`) were missing from
  the TextMate grammar, so they showed as plain text instead of keywords.

### Known limitations

- Color parity covers dark themes only; no light-theme equivalent yet.
- Semantic tokens capability is registered but currently emits nothing (see
  `src/server/features/semanticTokens.ts` for why).
- Not yet published; `publisher` is a placeholder.
