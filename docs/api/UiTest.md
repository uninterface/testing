# UiTest

The Playwright harness for finding rendered Uninterface controls, acting on them, and observing their state and presentation.

## API

### Import

```ts
import type { UiTest } from '@uninterface/testing/playwright'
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

export interface UiTest {
  stepSkipReason: StepSkipReason
  within(scope: Locator): UiTest
  navigationEntry(target: {
    name: string | RegExp
    kind: 'submenu' | 'destination'
  }): Locator
  columnHeaders(table: Locator): Locator
  columnHeader(header: Locator): UiColumnHeaderTest
  table(table: Locator): UiTableTest
  field(control: Locator): Promise<UiFieldTestParts>
  fieldGroup(group: Locator): UiFieldGroupTestParts
  fieldFeedback(editor: Locator): Promise<UiFieldFeedbackTestParts>
  checkable(control: Locator): Promise<UiCheckableTestParts>
  inputFrame(frame: Locator): UiInputFrameTestParts
  buttonFocus(button: Locator): Promise<FocusPaint>
  card(card: Locator): UiCardTestParts
  tableBody(table: Locator): UiTableBodyTestParts
  feedbackItem(item: Locator): UiFeedbackItemTestParts
  progressBar(bar: Locator): UiProgressBarTestParts
  indicator(indicator: Locator): UiIndicatorTestParts
  uploadRegion(region: Locator): Promise<UiUploadRegionTestParts>
  temporalPicker(picker: Locator): UiTemporalPickerTestParts
  menuEntryIcon(entry: Locator): UiMenuEntryIconTestParts
  modal(dialog: Locator): Promise<UiModalTestParts>
  popover(dialog: Locator): UiPopoverTest
  menu(surface: Locator): UiMenuTest
  select(target: UiTestTarget): UiSelectTest
  choosePageSize(target: UiTestTarget, size: number): Promise<void>
  multiSelect(target: UiTestTarget): UiMultiSelectTest
  checkbox(target: UiTestTarget): UiCheckboxTest
  treeCheckbox(row: Locator): {
    control: Locator
    target: Locator
  }
  treeDisclosure(row: Locator): Locator
  radioGroup(target: UiTestTarget): UiChoiceGroupTest
  checkboxGroup(target: UiTestTarget): UiChoiceGroupTest
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `stepSkipReason` | `(step: string, context: { browserName: PlaywrightWorkerOptions['browserName']; viewportWidth: number }) => string \| undefined` | Look up an accepted exception for this step and browser configuration. |
| `within` | `(scope: Locator) =>` [`UiTest`](UiTest.md) | Scope initial control discovery to the supplied locator. |
| `navigationEntry` | `(target: { name: string \| RegExp; kind: 'submenu' \| 'destination' }) => Locator` | Locate a rendered submenu or href destination by accessible name or pattern. |
| `columnHeaders` | `(table: Locator) => Locator` | Locate the rendered column headers of one table. |
| `columnHeader` | `(header: Locator) =>` [`UiColumnHeaderTest`](UiColumnHeaderTest.md) | Inspect the caption and sorting parts of one header. |
| `table` | `(table: Locator) =>` [`UiTableTest`](UiTableTest.md) | Inspect rendered table geometry. |
| `field` | `(control: Locator) => Promise<`[`UiFieldTestParts`](UiFieldTestParts.md)`>` | Resolve the rendered presentation of one editor. |
| `fieldGroup` | `(group: Locator) =>` [`UiFieldGroupTestParts`](UiFieldGroupTestParts.md) | Resolve the label and control area of one rendered field group. |
| `fieldFeedback` | `(editor: Locator) => Promise<`[`UiFieldFeedbackTestParts`](UiFieldFeedbackTestParts.md)`>` | Resolve the current validation presentation for an editor. |
| `checkable` | `(control: Locator) => Promise<`[`UiCheckableTestParts`](UiCheckableTestParts.md)`>` | Resolve the visible checkable label and control surface. |
| `inputFrame` | `(frame: Locator) =>` [`UiInputFrameTestParts`](UiInputFrameTestParts.md) | Resolve the painted surface of a shared input frame. |
| `buttonFocus` | `(button: Locator) => Promise<`[`FocusPaint`](browser-presentation.md#focuspaint)`>` | Read keyboard focus paint for a button. |
| `card` | `(card: Locator) =>` [`UiCardTestParts`](UiCardTestParts.md) | Inspect rendered card regions. |
| `tableBody` | `(table: Locator) =>` [`UiTableBodyTestParts`](UiTableBodyTestParts.md) | Inspect rendered body, scroll and status regions of a table. |
| `feedbackItem` | `(item: Locator) =>` [`UiFeedbackItemTestParts`](UiFeedbackItemTestParts.md) | Inspect one rendered feedback delivery. |
| `progressBar` | `(bar: Locator) =>` [`UiProgressBarTestParts`](UiProgressBarTestParts.md) | Inspect the rendered track and fill of a progress bar. |
| `indicator` | `(indicator: Locator) =>` [`UiIndicatorTestParts`](UiIndicatorTestParts.md) | Inspect the marker and surface of an indicator. |
| `uploadRegion` | `(region: Locator) => Promise<`[`UiUploadRegionTestParts`](UiUploadRegionTestParts.md)`>` | Inspect the rendered region and file chooser. |
| `temporalPicker` | `(picker: Locator) =>` [`UiTemporalPickerTestParts`](UiTemporalPickerTestParts.md) | Inspect the picker inputs and candidate controls. |
| `menuEntryIcon` | `(entry: Locator) =>` [`UiMenuEntryIconTestParts`](UiMenuEntryIconTestParts.md) | Inspect the icon artwork and column of a menu entry. |
| `modal` | `(dialog: Locator) => Promise<`[`UiModalTestParts`](UiModalTestParts.md)`>` | Inspect the rendered dialog body and actions. |
| `popover` | `(dialog: Locator) =>` [`UiPopoverTest`](UiPopoverTest.md) | Scope panel lookup to the supplied open popover. |
| `menu` | `(surface: Locator) =>` [`UiMenuTest`](UiMenuTest.md) | Scope command lookup to the supplied rendered menu. |
| `select` | `(target:` [`UiTestTarget`](UiTestTarget.md)`) =>` [`UiSelectTest`](UiSelectTest.md) | Discover one select using its semantic target. |
| `choosePageSize` | `(target:` [`UiTestTarget`](UiTestTarget.md)`, size: number) => Promise<void>` | Choose an available numeric paginator size using normal interaction. |
| `multiSelect` | `(target:` [`UiTestTarget`](UiTestTarget.md)`) =>` [`UiMultiSelectTest`](UiMultiSelectTest.md) | Discover one multiple-selection control and expose membership operations. |
| `checkbox` | `(target:` [`UiTestTarget`](UiTestTarget.md)`) =>` [`UiCheckboxTest`](UiCheckboxTest.md) | Discover one semantic checkbox and expose its checked operation. |
| `treeCheckbox` | `(row: Locator) => { control: Locator; target: Locator }` | Locate the state control and pointer target for one tree row. |
| `treeDisclosure` | `(row: Locator) => Locator` | Locate the rendered disclosure pointer target for one tree row. |
| `radioGroup` | `(target:` [`UiTestTarget`](UiTestTarget.md)`) =>` [`UiChoiceGroupTest`](UiChoiceGroupTest.md) | Discover a radio option group by semantic target. |
| `checkboxGroup` | `(target:` [`UiTestTarget`](UiTestTarget.md)`) =>` [`UiChoiceGroupTest`](UiChoiceGroupTest.md) | Discover a checkbox option group by semantic target. |

## Usage

The harness exposes `within(scope: Locator): UiTest`, `select(target: UiTestTarget): UiSelectTest` and `checkbox(target: UiTestTarget): UiCheckboxTest`. Scope applies to initial discovery, and popup ownership survives teleporting. The backend must identify actual parts. Verify that operating one repeated editor leaves the other unchanged.

`choosePageSize(target: UiTestTarget, size: number): Promise<void>` chooses a numeric option in a rendered `UiPaginatorSizeSelect`. Identify the control by its accessible name or by a locator to its combobox. The operation handles both native controls and mapped composite pickers. Assert the requested page size and resulting read separately.

`treeCheckbox(row)` returns the row's checkbox `control` and pointer `target` through the backend adapter. The row is the rendered tree item, and descendant rows have their own mappings.

`treeDisclosure(row)` returns the pointer target of the rendered row's disclosure control.

`field(control: Locator): Promise<UiFieldTestParts>` resolves presentation parts for an existing semantic editor. Call again after changing label strategies. The backend supplies locations; the caller supplies assertions. See [`UiFieldTestParts`](UiFieldTestParts.md).

`indicator(indicator: Locator): UiIndicatorTestParts` maps an indicator
identified by an authored locator to its rendered marker and painted surface.
Calling it without an adapter mapping throws. See [`UiIndicatorTestParts`](UiIndicatorTestParts.md).

`modal(dialog: Locator): Promise<UiModalTestParts>` resolves the body and
actions region of one rendered `UiModal`. Find the dialog by its accessible
name or a test ID. Assert the actions you expect to render in the returned
region. See [`UiModalTestParts`](UiModalTestParts.md).

`popover(dialog: Locator): UiPopoverTest` exposes the visible panel surface of
an open `UiPopover`. See [`UiPopoverTest`](UiPopoverTest.md).

`menu(surface: Locator): UiMenuTest` scopes command entry and popup lookup to
an already rendered `UiMenu` surface. See [`UiMenuTest`](UiMenuTest.md).

`navigationEntry({ name, kind }): Locator` discovers a `UiNavMenu` submenu trigger (`kind: 'submenu'`) or href destination (`kind: 'destination'`) by exact accessible name (or regular expression). Backend mappings own native roles and element targeting; tests use normal Playwright click, keyboard and state assertions. The entry must be rendered before acting: open its parents first. Discovery includes visible entries only and fails on ambiguity through Playwright's normal strictness.

`within()` limits navigation discovery to DOM descendants. It does not follow teleported navigation branches automatically; use the owning popup locator as a separate scope, or page scope when names are unique. This locator API does not implement a navigation-path engine, command entries without hrefs, or menu keyboard policy. Verify routing/history and retained business state separately from locating an entry.

`columnHeaders(table: Locator): Locator` locates the column headers of an existing table, which callers can first discover by role and accessible name. The default uses Playwright's `columnheader` role query. A backend adapter can map native header elements when role inference differs from browser accessibility semantics. Verify roles independently when using that mapping.

`columnHeader(header: Locator): UiColumnHeaderTest` exposes the rendered
caption and sorting parts of one header. `table(table: Locator): UiTableTest`
measures the rendered header separator. See [table header inspection](UiTableTest.md).

`radioGroup(target)` and `checkboxGroup(target)` return [`UiChoiceGroupTest`](UiChoiceGroupTest.md). Targets identify the group by accessible name, test ID or locator; options use semantic keys.

`multiSelect(target): UiMultiSelectTest` discovers a native listbox or composite combobox and provides membership operations through backend mappings.

`stepSkipReason(step, { browserName, viewportWidth })` looks up an accepted exception for a named browser test step. It returns `undefined` when the adapter omits the hook or the exception does not apply. The caller can mark the step as skipped and include the reason in the report. See [`UiTestAdapter`](UiTestAdapter.md).
