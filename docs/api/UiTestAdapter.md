# UiTestAdapter

The versioned backend mapping that supplies rendered parts to [`UiTest`](UiTest.md).

## API

### Import

```ts
import type { UiTestAdapter } from '@uninterface/testing/playwright'
```

### Declaration

```ts
type StepSkipReason = (
  step: string,
  context: {
    browserName: PlaywrightWorkerOptions['browserName']
    viewportWidth: number
  },
) => string | undefined

export interface UiTestAdapter {
  version: 1
  stepSkipReason?: StepSkipReason
  select(control: Locator): UiSelectTestParts
  multiSelect?(control: Locator): Promise<UiMultiSelectTestParts>
  checkbox(control: Locator): Locator
  treeCheckbox?(row: Locator): {
    control: Locator
    target: Locator
  }
  treeDisclosure?(row: Locator): Locator
  choice?(
    group: Locator,
    key: string,
    kind: 'radio' | 'checkbox',
  ): {
    control: Locator
    target: Locator
  }
  field?(control: Locator): Promise<UiFieldTestParts>
  fieldGroup?(group: Locator): UiFieldGroupTestParts
  fieldFeedback?(editor: Locator): Promise<UiFieldFeedbackTestParts>
  checkable?(control: Locator): Promise<UiCheckableTestParts>
  inputFrame?(frame: Locator): UiInputFrameTestParts
  buttonFocus?(button: Locator): FocusPaint | Promise<FocusPaint>
  card?(card: Locator): UiCardTestParts
  tableBody?(table: Locator): UiTableBodyTestParts
  feedbackItem?(item: Locator): UiFeedbackItemTestParts
  progressBar?(bar: Locator): UiProgressBarTestParts
  indicator?(indicator: Locator): UiIndicatorTestParts
  uploadRegion?(
    region: Locator,
  ): UiUploadRegionTestParts | Promise<UiUploadRegionTestParts>
  temporalPicker?(picker: Locator): UiTemporalPickerTestParts
  menuEntryIcon?(entry: Locator): UiMenuEntryIconTestParts
  modal?(dialog: Locator): UiModalTestParts
  popoverSurface?(dialog: Locator): Locator
  menuPopup?(menu: Locator): Locator
  navigationEntry?(
    scope: Page | Locator,
    target: {
      name: string | RegExp
      kind: 'submenu' | 'destination'
    },
  ): Locator
  columnHeaders?(table: Locator): Locator
  columnHeaderParts?(header: Locator): UiColumnHeaderTestParts
  tableHeaderSeparator?(table: Locator): {
    elements: Locator
    paint: 'box' | 'bottom-border'
  }
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `version` | `1` | Adapter protocol version. |
| `stepSkipReason` | `(step: string, context: { browserName: PlaywrightWorkerOptions['browserName']; viewportWidth: number }) => string \| undefined` | Optional. Report an accepted exception for a named step and matching browser/viewport. Return `undefined` otherwise. |
| `select` | `(control: Locator) =>` [`UiSelectTestParts`](UiSelectTestParts.md) | Map one select control to its rendered parts. |
| `multiSelect` | `(control: Locator) => Promise<`[`UiMultiSelectTestParts`](UiMultiSelectTestParts.md)`>` | Optional. Map the multiple-selection control and its explicit Clear action. |
| `checkbox` | `(control: Locator) => Locator` | Map the pointer target for a semantic checkbox. |
| `treeCheckbox` | `(row: Locator) => { control: Locator; target: Locator }` | Optional. Map a rendered tree item's checkbox state control and pointer target. |
| `treeDisclosure` | `(row: Locator) => Locator` | Optional. Map the row's own disclosure pointer target. |
| `choice` | `(group: Locator, key: string, kind: 'radio' \| 'checkbox') => { control: Locator; target: Locator }` | Optional. Map one keyed radio or checkbox option in the supplied group. |
| `field` | `(control: Locator) => Promise<`[`UiFieldTestParts`](UiFieldTestParts.md)`>` | Optional. Map one editor to its field presentation. |
| `fieldGroup` | `(group: Locator) =>` [`UiFieldGroupTestParts`](UiFieldGroupTestParts.md) | Optional. Map one rendered group to its label and editor area. |
| `fieldFeedback` | `(editor: Locator) => Promise<`[`UiFieldFeedbackTestParts`](UiFieldFeedbackTestParts.md)`>` | Optional. Map the editor's inline or tooltip feedback and invalid surface. |
| `checkable` | `(control: Locator) => Promise<`[`UiCheckableTestParts`](UiCheckableTestParts.md)`>` | Optional. Map the rendered text and surface of a checkbox or radio. |
| `inputFrame` | `(frame: Locator) =>` [`UiInputFrameTestParts`](UiInputFrameTestParts.md) | Optional. Map the rendered surface of a shared input frame. |
| `buttonFocus` | `(button: Locator) =>` [`FocusPaint`](browser-presentation.md#focuspaint) `\| Promise<`[`FocusPaint`](browser-presentation.md#focuspaint)`>` | Optional. Describe real keyboard focus paint shown by the button. |
| `card` | `(card: Locator) =>` [`UiCardTestParts`](UiCardTestParts.md) | Optional. Map the rendered regions of one card. |
| `tableBody` | `(table: Locator) =>` [`UiTableBodyTestParts`](UiTableBodyTestParts.md) | Optional. Map body, scrolling, empty and error parts of one table. |
| `feedbackItem` | `(item: Locator) =>` [`UiFeedbackItemTestParts`](UiFeedbackItemTestParts.md) | Optional. Map one floating feedback delivery. |
| `progressBar` | `(bar: Locator) =>` [`UiProgressBarTestParts`](UiProgressBarTestParts.md) | Optional. Map its painted track and fill. |
| `indicator` | `(indicator: Locator) =>` [`UiIndicatorTestParts`](UiIndicatorTestParts.md) | Optional. Map the actual indicator marker and surface. |
| `uploadRegion` | `(region: Locator) =>` [`UiUploadRegionTestParts`](UiUploadRegionTestParts.md) `\| Promise<`[`UiUploadRegionTestParts`](UiUploadRegionTestParts.md)`>` | Optional. Map the rendered upload region and chooser. |
| `temporalPicker` | `(picker: Locator) =>` [`UiTemporalPickerTestParts`](UiTemporalPickerTestParts.md) | Optional. Map the active picker inputs and date/time targets. |
| `menuEntryIcon` | `(entry: Locator) =>` [`UiMenuEntryIconTestParts`](UiMenuEntryIconTestParts.md) | Optional. Map the entry's own icon column and artwork. |
| `modal` | `(dialog: Locator) =>` [`UiModalTestParts`](UiModalTestParts.md) | Optional. Map the actual body and action areas of the supplied dialog. |
| `popoverSurface` | `(dialog: Locator) => Locator` | Optional. Locate the painted panel of the supplied open popover. |
| `menuPopup` | `(menu: Locator) => Locator` | Optional. Locate the owned popup of the supplied command menu. |
| `navigationEntry` | `(scope: Page \| Locator, target: { name: string \| RegExp; kind: 'submenu' \| 'destination' }) => Locator` | Optional. Locate the rendered submenu or href destination by exact name or pattern within scope. |
| `columnHeaders` | `(table: Locator) => Locator` | Optional. Locate only the supplied table's rendered header cells. |
| `columnHeaderParts` | `(header: Locator) =>` [`UiColumnHeaderTestParts`](UiColumnHeaderTestParts.md) | Optional. Map the caption and sorting parts of one header. |
| `tableHeaderSeparator` | `(table: Locator) => { elements: Locator; paint: 'box' \| 'bottom-border' }` | Optional. Locate the elements that paint the header divider and specify their paint mode. |

## Usage

See [rendered presentation parts](presentation-parts.md) for optional mappings for fields, checkables, input frames, button focus, cards, tables, feedback, progress, indicators, upload, temporal pickers and menu icons.

Mappings identify parts without acting or rewriting assertions. See the [mapping contract](../adapter-contract.md). Verify ownership, pointer actionability and state against real rendered views, including teleports.

Optional `field(control: Locator): Promise<UiFieldTestParts>` maps one field editor's painted label, label pointer target, surface and required decorations. The supplying backends implement it; other adapters may omit it if field inspection is not used. Calling field inspection without a mapping throws. See [`UiFieldTestParts`](UiFieldTestParts.md).

Optional `indicator(indicator: Locator): UiIndicatorTestParts` maps the live
visual marker and its painted surface within the supplied indicator.
[Indicator mapping contract](../adapter-contract.md#indicator-inspection)

Optional `modal(dialog: Locator): UiModalTestParts` maps one rendered
`UiModal` to its own body and optional actions region. Calling modal
inspection without a mapping throws. See [`UiModalTestParts`](UiModalTestParts.md).

Optional `popoverSurface(dialog: Locator): Locator` maps one open
`UiPopover` dialog to its painted panel. See [`UiPopoverTest`](UiPopoverTest.md).

Optional `navigationEntry(scope: Page | Locator, target: { name: string | RegExp; kind: 'submenu' | 'destination' }): Locator` maps named `UiNavMenu` submenu triggers and href destinations. It must retain the supplied scope and exact-name semantics and target actual entry elements, excluding unrelated buttons/links. Native roles may differ between roots and nested popups. The harness throws when this mapping is absent. Mapping must not click, expand menus, navigate directly or change acceptance assertions. See [`UiTest`](UiTest.md) for scope and teleport limits.

Optional `columnHeaderParts(header: Locator)` maps the caption, sort target and
indicator. Optional `tableHeaderSeparator(table: Locator)` maps the divider
elements and how they paint. See [table header inspection](UiTableTest.md).

Optional `columnHeaders(table: Locator): Locator` maps the rendered column headers of the supplied table. Keep the mapping scoped to that table's own header. The harness uses `table.getByRole('columnheader')` by default. Verify the mapped elements' accessibility roles separately if the mapping bypasses Playwright role inference.

Optional `choice(group, key, kind)` resolves `{ control, target }` for one radio or checkbox option. The control is the semantic state/keyboard target; target receives real pointer clicks. Mapping belongs to the backend; missing mappings fail explicitly. It must not select by duplicated labels, change model state or repair focus.

Optional `treeCheckbox(row)` resolves `{ control, target }` for the row's own checkbox. The shared harness exposes the same mapping as `uiTest.treeCheckbox(row)`.

Optional `treeDisclosure(row)` returns the pointer target of the row's own disclosure control.

Optional `multiSelect(control)` asynchronously returns UiMultiSelectTestParts, mapping the picker and explicit clear action. The shared harness owns multiple-selection operations.

Optional `stepSkipReason(step, { browserName, viewportWidth })` returns a nonempty reason for an accepted exception to a named browser test step. Return `undefined` for other step IDs and environments. The test owns the step ID and must explicitly opt in by querying it. See the [adapter contract](../adapter-contract.md#browser-test-step-exceptions).
